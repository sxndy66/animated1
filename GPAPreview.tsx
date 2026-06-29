import { NextResponse } from "next/server";

export async function GET() {
  try {
    return NextResponse.json({
      status: "ok",
      service: "augraduate",
      timestamp: new Date().toISOString()
    });
  } catch {
    return NextResponse.json({ status: "error", message: "Health check failed." }, { status: 500 });
  }
}
