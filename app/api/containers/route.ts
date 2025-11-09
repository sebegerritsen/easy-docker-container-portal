import { NextResponse } from 'next/server';
import { getContainers } from '@/lib/docker';

export async function GET() {
  const containers = await getContainers();
  return NextResponse.json(containers);
}

export const dynamic = 'force-dynamic';
