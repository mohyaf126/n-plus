import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  // Next.js 15+ allows params to be a Promise, so we await it to be safe across versions.
  // In Next.js < 15, it's just an object but can still be awaited if wrapped or we can just use any.
  // For standard compatibility:
  context: { params: Promise<{ id: string }> | { id: string } }
) {
  // Resolve params based on Next.js version (14 vs 15)
  const params = await context.params;
  const id = parseInt(params.id, 10);
  
  // Artificial delay of 500ms to simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  return NextResponse.json({
    id,
    name: `Widget ${id}`,
    description: `This is the detailed description for widget ${id}.`,
    price: (Math.random() * 100).toFixed(2),
    stock: Math.floor(Math.random() * 50),
  });
}
