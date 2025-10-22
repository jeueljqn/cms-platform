import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '../../../../lib/prisma';
import { signAccess, signRefresh } from '../../../../lib/auth';
import { withCors, handleOptions } from '../../../../lib/cors';

const ALLOWED_ROLES = ['admin', 'editor', 'author', 'viewer'];

export async function POST(req: Request) {
  try {
    const { email, password, name, role } = await req.json();

    if (!email || !password) {
      return withCors(NextResponse.json({ error: 'Missing fields' }, { status: 400 }));
    }

    if (role && !ALLOWED_ROLES.includes(role)) {
      return withCors(NextResponse.json({ error: 'Invalid role' }, { status: 400 }));
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return withCors(NextResponse.json({ error: 'Email already exists' }, { status: 400 }));
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, password: hashed, name, role: (role || 'author').toUpperCase() },
    });

    const accessToken = signAccess({ id: user.id, email: user.email, role: user.role });
    const refreshToken = signRefresh({ id: user.id });

    return withCors(NextResponse.json({ user: { id: user.id, email: user.email, role: user.role }, accessToken, refreshToken }));
  } catch (err) {
    console.error(err);
    return withCors(NextResponse.json({ error: 'Registration failed' }, { status: 500 }));
  }
}

export async function OPTIONS() {
  return handleOptions();
}
