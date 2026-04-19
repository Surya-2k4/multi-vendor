import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { comparePassword, signAuthToken, createAuthCookie } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !comparePassword(password, user.password)) {
    return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
  }

  const token = signAuthToken({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    locationId: user.locationId,
  });

  const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, locationId: user.locationId } });
  response.headers.set("Set-Cookie", createAuthCookie(token));
  return response;
}
