import { NextResponse } from 'next/server';
import { startContainer } from '@/lib/docker';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const result = await startContainer(id);
  return NextResponse.json(result);
}
