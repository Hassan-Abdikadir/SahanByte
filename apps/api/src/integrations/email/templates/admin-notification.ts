export function adminNotificationTemplate(
  title: string,
  details: Array<{ label: string; value: string }>,
): string {
  const rows = details
    .map(
      (d) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#9aa69d;">${d.label}</td><td style="padding:6px 0;color:#ffffff;">${d.value}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#171D19;color:#f3f5f1;padding:28px;border-radius:14px;">
      <h2 style="color:#D5F16A;margin:0 0 16px;">${title}</h2>
      <table style="border-collapse:collapse;font-size:14px;">${rows}</table>
    </div>
  `;
}
