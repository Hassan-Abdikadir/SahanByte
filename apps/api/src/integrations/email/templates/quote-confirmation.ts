export function quoteConfirmationTemplate(name: string, serviceType: string): string {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#171D19;color:#f3f5f1;padding:32px;border-radius:16px;">
      <h1 style="color:#D5F16A;margin:0 0 12px;">Quote Request Received</h1>
      <p style="font-size:15px;line-height:1.6;">Hello ${name},</p>
      <p style="font-size:15px;line-height:1.6;">
        We have received your project quote request for <strong>${serviceType}</strong>.
        Our engineering team is reviewing your requirements and will prepare a proposal soon.
      </p>
      <p style="margin-top:24px;color:#9aa69d;font-size:12px;">
        Sahanbyte Technologies — Beyond Code. Beyond Limits.
      </p>
    </div>
  `;
}
