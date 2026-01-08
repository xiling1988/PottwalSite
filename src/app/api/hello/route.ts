import { NextRequest } from 'next/server'

// Next.js API route support: https://nextjs.org/docs/app/api/route-handlers

export async function GET(request: NextRequest) {
  return Response.json({ name: 'John Doe' })
}

