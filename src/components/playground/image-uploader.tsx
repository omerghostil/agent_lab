"use client";

import { useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onSelect: (file: File | null) => void;
}

export function ImageUploader({ onSelect }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      onSelect(file);
    }
  }

  function handleClear() {
    setPreviewUrl(null);
    onSelect(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {previewUrl ? (
        <div className="relative w-10 h-10">
          <img
            src={previewUrl}
            alt="תצוגה מקדימה"
            className="w-10 h-10 rounded-lg object-cover border border-neutral-700"
          />
          <button
            type="button"
            onClick={handleClear}
            className={cn(
              "absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full",
              "bg-neutral-700 text-white flex items-center justify-center",
              "hover:bg-red-600 transition-colors"
            )}
          >
            <X className="w-2.5 h-2.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            "w-9 h-9 rounded-lg flex items-center justify-center",
            "text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors"
          )}
          aria-label="העלאת תמונה"
        >
          <Upload className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
