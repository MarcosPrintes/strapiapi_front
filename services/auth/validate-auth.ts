import { NextRequest, NextResponse } from "next/server";

import { getApiToken } from "@/lib/env";

export function validateAuth(request: NextRequest): NextResponse | null {
  const authHeader = request.headers.get("auth");

  if (!authHeader) {
    return NextResponse.json(
      { error: "Missing auth header" },
      { status: 401 },
    );
  }

  try {
    if (authHeader !== getApiToken()) {
      return NextResponse.json({ error: "Invalid API token" }, { status: 403 });
    }
  } catch {
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 },
    );
  }

  return null;
}
