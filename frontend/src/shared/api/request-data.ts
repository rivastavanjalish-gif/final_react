import { apiRequest } from "@/shared/api/client";
export class ApiRequestError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

export async function requestData<T = object>(
  url: string,
  method = "GET",
  payload?: unknown,
  extraHeaders?: HeadersInit,
  signal?: AbortSignal,
): Promise<T> {
  const headers = new Headers(extraHeaders);
  const body =
    payload instanceof FormData
      ? payload
      : payload === undefined
        ? undefined
        : JSON.stringify(payload);
  if (typeof body === "string") headers.set("Content-Type", "application/json");
  const response = await apiRequest(url, { method, headers, body, signal });
  const result = await response.json();
  if (!response.ok || !result.success) {
    const details = (result.error?.details as { message: string }[] | undefined)
      ?.map((issue) => issue.message)
      .join(" ");
    throw new ApiRequestError(
      response.status,
      result.error?.code ?? "REQUEST_FAILED",
      details || result.message || "PitchMate could not complete your request.",
    );
  }
  return result.data;
}
