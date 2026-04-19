import { NextResponse } from "next/server";
import { destroyAuthCookie } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ message: "Logged out" });
  response.headers.set("Set-Cookie", destroyAuthCookie());
  return response;
}
