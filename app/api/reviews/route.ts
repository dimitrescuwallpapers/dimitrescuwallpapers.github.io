import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { prisma } from '@/lib/prisma';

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

    // Transform the data to include user image in the review object
    const reviewsWithUserImage = reviews.map(review => ({
      ...review,
      image: review.user?.image || null,
    }));

    return NextResponse.json(reviewsWithUserImage, { status: 200 });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get the authenticated user from the JWT token
    const token = await getToken({ 
      req: request, 
      secret: process.env.AUTH_SECRET 
    });

    if (!token?.id || typeof token.id !== 'string') {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, role, review, rating } = body;

    if (!name || !role || !review || !rating) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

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
        name: name.trim(),
        role: role.trim(),
        review: review.trim(),
        rating: parseInt(rating),
        userId: token.id,
      },
    });

    return NextResponse.json(
      { 
        message: 'Review submitted successfully!',
        review: newReview 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
