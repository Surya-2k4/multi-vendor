import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionToken, verifyAuthToken } from "@/lib/auth";
import { productUpdateSchema } from "@/lib/validators";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { location: true },
  });

  if (!product) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  return NextResponse.json(product);
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = await getSessionToken();
  const user = verifyAuthToken(token);
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  if (user.role !== "ADMIN" && user.id !== product.createdById) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = productUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid update body." }, { status: 400 });
  }

  if (parsed.data.status && user.role !== "ADMIN") {
    return NextResponse.json({ message: "Only admins can change product status." }, { status: 403 });
  }

  const updated = await prisma.product.update({
    where: { id },
    data: {
      name: parsed.data.name ?? undefined,
      description: parsed.data.description ?? undefined,
      story: parsed.data.story ?? undefined,
      price: parsed.data.price ?? undefined,
      status: parsed.data.status ?? undefined,
      images: parsed.data.images ?? undefined,
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = await getSessionToken();
  const user = verifyAuthToken(token);
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  if (user.role !== "ADMIN" && user.id !== product.createdById) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  if (user.role !== "ADMIN" && product.status !== "PENDING") {
    return NextResponse.json({ message: "Only pending products can be deleted by a tribal head." }, { status: 403 });
  }

  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ message: "Product deleted." });
}
