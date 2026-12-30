function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char] ?? char;
  });
}

export function contactConfirmationTemplate(name: string, subject: string): string {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#171D19;color:#f3f5f1;padding:32px;border-radius:16px;">
      <h1 style="color:#D5F16A;margin:0 0 12px;">Sahanbyte Technologies</h1>
      <p style="font-size:15px;line-height:1.6;">Hello ${escapeHtml(name)},</p>
      <p style="font-size:15px;line-height:1.6;">
        Thank you for contacting Sahanbyte Technologies regarding <strong>${escapeHtml(subject)}</strong>.
        Our team has received your message and will respond shortly.
      </p>
      <p style="margin-top:24px;color:#9aa69d;font-size:12px;">
        Beyond Code. Beyond Limits. — Engineering What's Next.
      </p>
    </div>
  `;
}
