import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionToken, verifyAuthToken } from "@/lib/auth";
import { productCreateSchema } from "@/lib/validators";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const location = url.searchParams.get("location") ?? undefined;
  const products = await prisma.product.findMany({
    where: {
      status: "APPROVED",
      location: location ? { name: location } : undefined,
    },
    include: { location: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const token = await getSessionToken();
  const user = verifyAuthToken(token);

  if (!user || user.role !== "TRIBAL_HEAD") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = productCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid product payload." }, { status: 400 });
  }

  const product = await prisma.product.create({
    data: {
      name: parsed.data.name,
      description: parsed.data.description,
      story: parsed.data.story,
      price: parsed.data.price,
      images: parsed.data.images ?? [],
      createdById: user.id,
      locationId: parsed.data.locationId,
    },
  });

  return NextResponse.json(product, { status: 201 });
}
