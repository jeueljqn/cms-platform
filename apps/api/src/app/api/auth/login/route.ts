import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '../../../../lib/prisma';
import { signAccess, signRefresh } from '../../../../lib/auth';
import { withCors, handleOptions } from '../../../../lib/cors';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user)
    return withCors(NextResponse.json({ error: 'Invalid credentials' }, { status: 401 }));

  const valid = await bcrypt.compare(password, user.password);
  if (!valid)
    return withCors(NextResponse.json({ error: 'Invalid credentials' }, { status: 401 }));

  const accessToken = signAccess({ id: user.id, email: user.email, role: user.role });
  const refreshToken = signRefresh({ id: user.id });

  return withCors(
    NextResponse.json({
      user: { id: user.id, email: user.email, role: user.role },
      accessToken,
      refreshToken,
    })
  );
}

export async function OPTIONS() {
  return handleOptions();
}
