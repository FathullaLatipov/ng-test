export type LeadResult = { ok: true } | { ok: false; message: string };

/** File → base64 (without the data: prefix) */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function submitLead(payload: Record<string, string>): Promise<LeadResult> {
  let res: Response;
  try {
    res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, message: "Нет соединения с сервером. Проверьте интернет и попробуйте ещё раз." };
  }
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
  if (!res.ok || !json.ok) {
    return {
      ok: false,
      message:
        json.message ||
        "Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз или позвоните нам.",
    };
  }
  return { ok: true };
}
