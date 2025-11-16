import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    // Get the authenticated user from the JWT token
    const token = await getToken({ 
      req: request, 
      secret: process.env.AUTH_SECRET,
      secureCookie: true,
    });

    if (!token?.id || typeof token.id !== "string") {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Check if user has already submitted a review
    const existingReview = await prisma.review.findFirst({
      where: {
        userId: token.id,
      },
      select: {
        id: true,
        name: true,
        role: true,
        review: true,
        rating: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      hasReview: !!existingReview,
      review: existingReview || null,
    }, { status: 200 });

  } catch {
    return NextResponse.json(
      { error: "Failed to check review status" },
      { status: 500 }
    );
  }
}
