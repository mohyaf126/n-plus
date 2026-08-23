import { NextResponse } from 'next/server';

export async function GET() {
  // Generate an array of 20 widget IDs: [1, 2, ..., 20]
  const ids = Array.from({ length: 20 }, (_, i) => i + 1);
  return NextResponse.json(ids);
}
