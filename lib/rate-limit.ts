import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';

interface RateLimitOptions {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Maximum requests per window
}

export async function rateLimit(options: RateLimitOptions, request: NextRequest): Promise<{ success: boolean; limit: number; remaining: number; resetTime: number }> {
  const ip = request.headers.get('x-forwarded-for') || 
             request.headers.get('x-real-ip') || 
             'unknown';
  const now = new Date();

  try {
    // Clean up expired entries first
    await prisma.rateLimit.deleteMany({
      where: {
        resetTime: {
          lt: now
        }
      }
    });

    // Get or create rate limit entry
    const existing = await prisma.rateLimit.findUnique({
      where: { ip }
    });

    if (!existing || existing.resetTime < now) {
      // First request or window expired
      const resetTime = new Date(now.getTime() + options.windowMs);
      
      await prisma.rateLimit.upsert({
        where: { ip },
        update: {
          count: 1,
          resetTime,
          lastRequest: now
        },
        create: {
          ip,
          count: 1,
          resetTime,
          lastRequest: now
        }
      });
      
      return {
        success: true,
        limit: options.maxRequests,
        remaining: options.maxRequests - 1,
        resetTime: resetTime.getTime()
      };
    }

    if (existing.count >= options.maxRequests) {
      // Rate limit exceeded
      return {
        success: false,
        limit: options.maxRequests,
        remaining: 0,
        resetTime: existing.resetTime.getTime()
      };
    }

    // Increment counter
    await prisma.rateLimit.update({
      where: { ip },
      data: {
        count: existing.count + 1,
        lastRequest: now
      }
    });

    return {
      success: true,
      limit: options.maxRequests,
      remaining: options.maxRequests - (existing.count + 1),
      resetTime: existing.resetTime.getTime()
    };
  } catch (error) {
    console.error('Rate limiting error:', error);
    // If database fails, allow the request (fail open)
    return {
      success: true,
      limit: options.maxRequests,
      remaining: options.maxRequests - 1,
      resetTime: now.getTime() + options.windowMs
    };
  }
}

// Pre-configured rate limiters
export const reviewRateLimit = (request: NextRequest) => rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  maxRequests: 2 // 2 review attempts per 5 minutes (allows for 1 retry)
}, request);

export const generalRateLimit = (request: NextRequest) => rateLimit({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 60 // 60 requests per minute
}, request);
