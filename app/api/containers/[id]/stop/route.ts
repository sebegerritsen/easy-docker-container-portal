import { NextResponse } from 'next/server';
import { stopContainer } from '@/lib/docker';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const result = await stopContainer(id);
  return NextResponse.json(result);
}
