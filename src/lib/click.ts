// The Big Game click id a visitor arrived with (see src/proxy.ts).
export const CLICK_COOKIE = "bg_click";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function clickFrom(request: Request): string | undefined {
  const m = (request.headers.get("cookie") ?? "").match(/(?:^|;\s*)bg_click=([^;]+)/);
  const v = m?.[1];
  return v && UUID.test(v) ? v : undefined;
}
