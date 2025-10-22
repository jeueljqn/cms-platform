import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { withCors } from '../../../../lib/cors';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q");
  if (!q) return withCors(NextResponse.json([], { status: 200 }));
  // basic search using ILIKE for postgres
  const results = await prisma.article.findMany({
    where: {
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { content: { contains: q, mode: "insensitive" } }
      ]
    },
    take: 50
  });
  return withCors(NextResponse.json(results));
}

export async function OPTIONS() { return withCors(new Response(null, { status: 204 })); }
