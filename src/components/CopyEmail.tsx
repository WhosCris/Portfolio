"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copia el correo:", email);
    }
  }

  return (
    <button onClick={copy} className="btn btn--primary" aria-live="polite">
      {copied ? "Copiado" : "Copiar correo"}
    </button>
  );
}
