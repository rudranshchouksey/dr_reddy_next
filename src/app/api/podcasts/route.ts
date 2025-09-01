import { apiHeaders, baseUrl } from '@/lib/config/config';
import { NextResponse } from 'next/server';

export async function GET() {
  const response = await fetch(`${baseUrl}/api/video-podcast`, {
    headers: apiHeaders,
  });
  const data = await response.json();
  return NextResponse.json(data);
}
