import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const users = await prisma.user.findMany({
    take: 25,
    orderBy: { createdAt: 'desc' },
    select: { id: true, email: true, name: true, createdAt: true }
  });
  return NextResponse.json({ users });
}
