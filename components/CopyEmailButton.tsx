"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard?.writeText(email);
    } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button type="button" className="btn btn-primary" onClick={handleCopy}>
      {copied ? `Copied ${email} ✓` : `Copy ${email}`}
    </button>
  );
}
