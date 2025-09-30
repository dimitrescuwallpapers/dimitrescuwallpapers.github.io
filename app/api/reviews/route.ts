import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { prisma } from '@/lib/prisma';
import { reviewRateLimit } from '@/lib/rate-limit';
import { InputValidator } from '@/lib/input-validator';
import { VALIDATION_LIMITS } from '@/lib/security-patterns';

// CORS configuration
function getCorsHeaders(request: NextRequest) {
  const origin = request.headers.get('origin');
  
  // Allowed origins
  const allowedOrigins = [
    'https://dimitrescuwallpapers.vercel.app', // Production
    'http://localhost:3000', // Development
    'https://app3000.localhost.com', // Development
  ];
  
  // Check if origin is allowed and ensure it's a string
  const allowedOrigin = (origin && allowedOrigins.includes(origin)) 
    ? origin 
    : 'https://dimitrescuwallpapers.vercel.app';
  
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: getCorsHeaders(request),
  });
}

export async function GET(request: NextRequest) {
  try {
    const reviews = await prisma.review.findMany({
      include: {
        user: {
          select: {
            image: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const publicReviews = reviews.map(review => ({
      id: review.id,
      name: review.name,
      role: review.role,
      review: review.review,
      rating: review.rating,
      createdAt: review.createdAt,
      image: review.user?.image || null,
    }));

    return NextResponse.json(publicReviews, { 
      status: 200,
      headers: getCorsHeaders(request)
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { 
        status: 500,
        headers: getCorsHeaders(request)
      }
    );
  }
}


export async function POST(request: NextRequest) {
  try {
    // Basic request size check (reviews shouldn't be huge)
    const contentLength = request.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > 10000) { // 10KB limit
      return NextResponse.json(
        { error: 'Request too large' },
        { 
          status: 413,
          headers: getCorsHeaders(request)
        }
      );
    }


    const rateLimitResult = await reviewRateLimit(request);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { 
          error: 'Too many requests. Please try again later.',
          retryAfter: Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000)
        },
        { 
          status: 429,
          headers: {
            ...getCorsHeaders(request),
            'Retry-After': Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000).toString(),
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': rateLimitResult.resetTime.toString()
          }
        }
      );
    }

    // Get the authenticated user from the JWT token
    const token = await getToken({ 
      req: request, 
      secret: process.env.AUTH_SECRET,
      secureCookie: true,
    });

    if (!token?.id || typeof token.id !== 'string') {
      return NextResponse.json(
        { error: 'Authentication required' },
        { 
          status: 401,
          headers: getCorsHeaders(request)
        }
      );
    }

    // Parse and validate request body
    let body;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { 
          status: 400,
          headers: getCorsHeaders(request)
        }
      );
    }

    const { name, role, review, rating } = body;

    try {
      const validatedName = InputValidator.validateText(name, 'Name', VALIDATION_LIMITS.NAME_MAX_LENGTH);
      const validatedRole = InputValidator.validateText(role, 'Role', VALIDATION_LIMITS.ROLE_MAX_LENGTH);
      const validatedReview = InputValidator.validateText(review, 'Review', VALIDATION_LIMITS.REVIEW_MAX_LENGTH);
      const validatedRating = InputValidator.validateRating(rating);

      const existingReview = await prisma.review.findFirst({
        where: {
          userId: token.id,
        },
      });

      if (existingReview) {
        return NextResponse.json(
          { error: 'You have already submitted a review. Each user can only submit one review.' },
          { 
            status: 409,
            headers: getCorsHeaders(request)
          }
        );
      }

      const newReview = await prisma.review.create({
        data: {
          name: validatedName,
          role: validatedRole,
          review: validatedReview,
          rating: validatedRating,
          userId: token.id,
        },
      });

      return NextResponse.json(
        { 
          message: 'Review submitted successfully!',
          review: {
            id: newReview.id,
            name: newReview.name,
            role: newReview.role,
            review: newReview.review,
            rating: newReview.rating,
            createdAt: newReview.createdAt
          }
        },
        { 
          status: 201,
          headers: getCorsHeaders(request)
        }
      );
    } catch (validationError) {
      const errorMessage = validationError instanceof Error ? validationError.message : 'Invalid input';
      
      // Check if this is a security alert
      const isSecurityAlert = errorMessage.includes('SECURITY ALERT:');
      
      return NextResponse.json(
        { 
          error: errorMessage,
          securityAlert: isSecurityAlert,
        },
        { 
          status: 400,
          headers: getCorsHeaders(request)
        }
      );
    }
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { error: 'Failed to create review' },
      { 
        status: 500,
        headers: getCorsHeaders(request)
      }
    );
  }
}
