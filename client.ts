"use client";

import { useRef, useState } from "react";
import { parseOCRText } from "@/lib/ocr/parser";
import { validateParsedSubjects } from "@/lib/ocr/validator";
import type { ParsedSubject } from "@/lib/types";
import { Button } from "@/components/ui/Button";

type TesseractResult = {
  data: {
    text: string;
  };
};

type TesseractBrowser = {
  recognize: (
    file: File,
    language: string,
    options: { logger: () => void },
  ) => Promise<TesseractResult>;
};

declare global {
  interface Window {
    Tesseract?: TesseractBrowser;
  }
}

function loadTesseract(): Promise<TesseractBrowser> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("OCR is only available in the browser."));
      return;
    }

    if (window.Tesseract) {
      resolve(window.Tesseract);
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>("script[data-augraduate-ocr]");
    if (existingScript) {
      existingScript.addEventListener("load", () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error("OCR engine failed to initialize."));
      });
      existingScript.addEventListener("error", () => reject(new Error("OCR engine failed to load.")));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
    script.async = true;
    script.defer = true;
    script.dataset.augraduateOcr = "true";
    script.onload = () => {
      if (window.Tesseract) resolve(window.Tesseract);
      else reject(new Error("OCR engine failed to initialize."));
    };
    script.onerror = () => reject(new Error("OCR engine failed to load."));
    document.head.appendChild(script);
  });
}

export function OCRUploader({ onParsed }: { onParsed: (subjects: ParsedSubject[]) => void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleFile(file: File): Promise<void> {
    setProcessing(true);
    setMessage(null);

    try {
      if (!file.type.startsWith("image/")) {
        setMessage("Upload a PNG, JPG, or WebP screenshot.");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setMessage("Image must be below 5 MB.");
        return;
      }

      const tesseract = await loadTesseract();
      const result = await tesseract.recognize(file, "eng", { logger: () => undefined });
      const parsed = parseOCRText(result.data.text);
      const validated = validateParsedSubjects(parsed);

      if (!validated.success || validated.data.length === 0) {
        setMessage("No valid subjects detected. Use manual entry below.");
        return;
      }

      onParsed(validated.data);
      setMessage(`${validated.data.length} subjects detected. Review before saving.`);
    } catch {
      setMessage("OCR failed. Use manual entry below.");
    } finally {
      setProcessing(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <section className="card border-primary/30 bg-primary/5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="badge border-primary/30 text-primary">OCR scanner</p>
          <h2 className="mt-3 font-display text-2xl font-black">Upload AU result screenshot</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-text-muted">
            The scanner extracts subject code, name, credits, and grade. Always review the table before saving.
          </p>
        </div>
        <input
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void handleFile(file);
          }}
          ref={inputRef}
          type="file"
        />
        <Button loading={processing} onClick={() => inputRef.current?.click()} type="button">
          Choose screenshot
        </Button>
      </div>
      {message ? <p className="mt-4 text-sm text-text-muted">{message}</p> : null}
    </section>
  );
}
