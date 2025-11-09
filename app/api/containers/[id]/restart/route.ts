import { NextResponse } from 'next/server';
import { restartContainer } from '@/lib/docker';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const result = await restartContainer(id);
  return NextResponse.json(result);
}
