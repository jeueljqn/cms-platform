import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { requireAuth } from '../../../lib/auth';

import { withCors } from '../../../lib/cors';

export async function GET(request: Request) {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: 'desc' },
    include: { author: { select: { id: true, name: true, email: true } } },
  });

  return withCors(NextResponse.json(articles));
}

export async function POST(request: Request) {
  // Verify JWT and extract user info
  const user = await requireAuth(request);
  if (!user) {
    return withCors(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }));
  }

  const body = await request.json();
  const { title, content, slug, tags = [] } = body;

  // Basic validation
  if (!title || !content || !slug) {
    return withCors(NextResponse.json({ error: 'Missing fields' }, { status: 400 }));
  }

  // Create article linked to logged-in user
  const article = await prisma.article.create({
    data: {
      title,
      content,
      slug,
      tags,
      authorId: (user as any).id, // ✅ link to the user from the token
    },
  });

  // Create the initial content version
  await prisma.contentVersion.create({
    data: {
      contentId: article.id,
      version: 1,
      data: { title, content },
      createdBy: (user as any).id,
    },
  });

  return withCors(NextResponse.json(article, { status: 201 }));
}

export async function OPTIONS() { return withCors(new Response(null, { status: 204 })); }
