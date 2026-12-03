// Helper utilities for opening Gmail directly in the browser rather than
// relying on OS-level mailto: protocol handlers (which often do nothing).

export function gmailComposeUrl(to: string, subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
