import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const POST = async (request: NextRequest) => {
  const cookieStore = await cookies();
  const body = await request.text();

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      cookie: cookieStore.toString(),
    },
    body,
  });

  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
};
