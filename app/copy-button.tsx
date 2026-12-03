'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const copyWithFallback = () => {
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const copiedToClipboard = document.execCommand('copy');
    field.remove();

    if (!copiedToClipboard) throw new Error('No se pudo copiar');
  };

  const copyValue = async () => {
    setCopyFailed(false);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          copyWithFallback();
        }
      } else {
        copyWithFallback();
      }

      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <button
      type="button"
      onClick={copyValue}
      aria-label={copied ? 'Dato copiado' : copyFailed ? 'No se pudo copiar el dato' : 'Copiar dato'}
      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      {copied ? 'Copiado' : copyFailed ? 'No se pudo copiar' : 'Copiar'}
    </button>
  );
}
