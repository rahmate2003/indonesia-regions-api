import { NextRequest, NextResponse } from "next/server"
import { checkRateLimit } from "@/lib/rate-limit"

const RATE_LIMIT_MAX_REQUESTS = 100
const RATE_LIMIT_WINDOW_MS = 60_000

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")
  if (cfIp) return cfIp.trim()

  const realIp = request.headers.get("x-real-ip")
  if (realIp) return realIp.trim()

  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim()
    if (firstIp) return firstIp
  }

  return "unknown"
}

export function middleware(request: NextRequest) {
  if (request.method === "OPTIONS") {
    return NextResponse.next()
  }

  const clientIp = getClientIp(request)
  const result = checkRateLimit(clientIp, RATE_LIMIT_MAX_REQUESTS, RATE_LIMIT_WINDOW_MS)
  const resetTimestamp = Math.ceil(result.resetAt / 1000).toString()

  if (!result.allowed) {
    return NextResponse.json(
      {
        status: false,
        statusCode: 429,
        message: "Too many requests. Limit is 100 requests per 60 seconds.",
        data: null,
      },
      {
        status: 429,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Retry-After": result.retryAfterSeconds.toString(),
          "X-RateLimit-Limit": result.limit.toString(),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": resetTimestamp,
        },
      }
    )
  }

  const response = NextResponse.next()
  response.headers.set("X-RateLimit-Limit", result.limit.toString())
  response.headers.set("X-RateLimit-Remaining", result.remaining.toString())
  response.headers.set("X-RateLimit-Reset", resetTimestamp)
  return response
}

export const config = {
  matcher: ["/api/:path*"],
}
