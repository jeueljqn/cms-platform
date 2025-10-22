import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { withCors } from '../../../lib/cors';
import { requireAuth } from '../../../lib/auth';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const articleId = url.searchParams.get('articleId');
  if (!articleId) return withCors(NextResponse.json([], { status: 200 }));
  const comments = await prisma.comment.findMany({
    where: { articleId },
    orderBy: { createdAt: 'desc' }
  });
  return withCors(NextResponse.json(comments));
}

export async function POST(request: Request) {
  const user = await requireAuth(request);
  const body = await request.json();
  const { articleId, text } = body;
  const authorId = user ? (user as any).id : null;
  const comment = await prisma.comment.create({
    data: { articleId, text, authorId }
  });
  return withCors(NextResponse.json(comment, { status: 201 }));
}

export async function OPTIONS() {
  return withCors(new Response(null, { status: 204 }));
}
