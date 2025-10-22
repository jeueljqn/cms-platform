import { NextResponse } from 'next/server';
import { prisma } from '@/src/lib/prisma';
import { withCors } from '@/src/lib/cors';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');

  if (slug) {
    const article = await prisma.article.findUnique({
      where: { slug },
      include: { author: { select: { id: true, name: true, email: true } } },
    });
    if (!article) {
      return withCors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
    }
    return withCors(NextResponse.json(article));
  }

  const articles = await prisma.article.findMany({
    orderBy: { createdAt: 'desc' },
    include: { author: { select: { id: true, name: true, email: true } } },
  });

  return withCors(NextResponse.json(articles));
}
