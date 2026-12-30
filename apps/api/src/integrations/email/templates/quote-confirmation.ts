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

export function quoteConfirmationTemplate(
  name: string,
  serviceType: string,
  reference?: string,
): string {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#171D19;color:#f3f5f1;padding:32px;border-radius:16px;">
      <h1 style="color:#D5F16A;margin:0 0 12px;">Quote Request Received</h1>
      <p style="font-size:15px;line-height:1.6;">Hello ${escapeHtml(name)},</p>
      <p style="font-size:15px;line-height:1.6;">
        We have received your project quote request for <strong>${escapeHtml(serviceType)}</strong>.
      </p>
      ${
        reference
          ? `<p style="margin:16px 0;padding:12px 16px;background:#1d2520;border-left:3px solid #D5F16A;font-family:monospace;font-size:14px;">Reference: <strong>${escapeHtml(reference)}</strong></p>`
          : ""
      }
      <p style="font-size:15px;line-height:1.6;">
        Our engineering team is reviewing your requirements and will contact you regarding the next steps.
      </p>
      <p style="margin-top:24px;color:#9aa69d;font-size:12px;">
        Sahanbyte Technologies — Beyond Code. Beyond Limits.
      </p>
    </div>
  `;
}
