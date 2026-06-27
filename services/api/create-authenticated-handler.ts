import { NextRequest, NextResponse } from "next/server";

import { validateAuth } from "@/services/auth/validate-auth";

type RouteHandler = (
  request: NextRequest,
) => Promise<NextResponse> | NextResponse;

export function createAuthenticatedHandler(handler: RouteHandler): RouteHandler {
  return async (request: NextRequest) => {
    const authError = validateAuth(request);

    if (authError) {
      return authError;
    }

    return handler(request);
  };
}
