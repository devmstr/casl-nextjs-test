import type { NextRequest, NextFetchEvent, NextResponse } from 'next/server'

declare type CustomMiddleware = (
  request: NextRequest,
  event: NextFetchEvent,
  response: NextResponse
) => Promise<NextResponse> | NextResponse

declare type MiddlewareFactory = (next: CustomMiddleware) => CustomMiddleware
