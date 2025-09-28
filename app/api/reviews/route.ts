import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { prisma } from '@/lib/prisma';
import { reviewRateLimit } from '@/lib/rate-limit';

export async function GET() {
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

    return NextResponse.json(publicReviews, { status: 200 });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

// Input validation and sanitization functions
function validateAndSanitizeInput(input: any, fieldName: string, maxLength: number) {
  if (!input || typeof input !== 'string') {
    throw new Error(`${fieldName} must be a non-empty string`);
  }
  
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    throw new Error(`${fieldName} cannot be empty`);
  }
  
  if (trimmed.length > maxLength) {
    throw new Error(`${fieldName} must be less than ${maxLength} characters`);
  }
  
  // HTML sanitization
  return trimmed
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, '') // Remove event handlers
    .replace(/data:/gi, '') // Remove data: protocol
    .replace(/vbscript:/gi, '') // Remove vbscript: protocol
    .replace(/[<>]/g, ''); // Remove remaining < and > characters
}

function validateRating(rating: any) {
  const numRating = parseInt(rating);
  if (isNaN(numRating) || numRating < 1 || numRating > 5) {
    throw new Error('Rating must be a number between 1 and 5');
  }
  return numRating;
}

export async function POST(request: NextRequest) {
  try {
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
        { status: 401 }
      );
    }

    // Parse and validate request body
    let body;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    const { name, role, review, rating } = body;

    try {
      const sanitizedName = validateAndSanitizeInput(name, 'Name', 100);
      const sanitizedRole = validateAndSanitizeInput(role, 'Role', 100);
      const sanitizedReview = validateAndSanitizeInput(review, 'Review', 1000);
      const validatedRating = validateRating(rating);

      const existingReview = await prisma.review.findFirst({
        where: {
          userId: token.id,
        },
      });

      if (existingReview) {
        return NextResponse.json(
          { error: 'You have already submitted a review. Each user can only submit one review.' },
          { status: 409 }
        );
      }

      const newReview = await prisma.review.create({
        data: {
          name: sanitizedName,
          role: sanitizedRole,
          review: sanitizedReview,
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
        { status: 201 }
      );
    } catch (validationError) {
      return NextResponse.json(
        { error: validationError instanceof Error ? validationError.message : 'Invalid input' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
