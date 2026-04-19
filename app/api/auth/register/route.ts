import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, signAuthToken, createAuthCookie } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid registration payload." }, { status: 400 });
  }

  const { name, email, password, role, locationId } = parsed.data;

  if (role === "TRIBAL_HEAD" && !locationId) {
    return NextResponse.json({ message: "Tribal head accounts require a location ID." }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ message: "Email already registered." }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashPassword(password),
      role,
      locationId: role === "TRIBAL_HEAD" ? locationId : undefined,
    },
  });

  const token = signAuthToken({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    locationId: user.locationId,
  });

  const response = NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role, locationId: user.locationId },
  }, { status: 201 });

  response.headers.set("Set-Cookie", createAuthCookie(token));
  return response;
}
