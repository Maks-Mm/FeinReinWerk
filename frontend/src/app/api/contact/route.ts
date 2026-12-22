import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Backend integration is not configured yet." },
    { status: 501 },
  );
}
