export const customFetch = async <T>(
  url: string,
  options: RequestInit = {},
): Promise<T> => {
  const headers = new Headers(options.headers);

  if (typeof window === "undefined") {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    headers.set("cookie", cookieStore.toString());
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
    ...options,
    headers,
    credentials: "include",
  });

  const data = await response.json().catch(() => undefined);

  return {
    data,
    status: response.status,
    headers: response.headers,
  } as T;
};