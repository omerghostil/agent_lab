"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { Camera, X, Aperture } from "lucide-react";
import { cn } from "@/lib/utils";

interface LiveCameraCaptureProps {
  onCapture: (file: File | null) => void;
}

export function LiveCameraCapture({ onCapture }: LiveCameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => {
    return () => stopStream();
  }, [stopStream]);

  async function openCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: 1280, height: 720 },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsOpen(true);
    } catch {
      setIsOpen(false);
    }
  }

  function capture() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `capture-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        setPreviewUrl(URL.createObjectURL(file));
        onCapture(file);
        closeCamera();
      },
      "image/jpeg",
      0.85
    );
  }

  function closeCamera() {
    stopStream();
    setIsOpen(false);
  }

  function clearCapture() {
    setPreviewUrl(null);
    onCapture(null);
  }

  if (previewUrl) {
    return (
      <div className="relative w-10 h-10">
        <img
          src={previewUrl}
          alt="צילום"
          className="w-10 h-10 rounded-lg object-cover border border-neutral-700"
        />
        <button
          type="button"
          onClick={clearCapture}
          className={cn(
            "absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full",
            "bg-neutral-700 text-white flex items-center justify-center",
            "hover:bg-red-600 transition-colors"
          )}
        >
          <X className="w-2.5 h-2.5" />
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={openCamera}
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center",
          "text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors"
        )}
        aria-label="צילום מצלמה"
      >
        <Camera className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[200] bg-black/90 flex flex-col items-center justify-center gap-4">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="max-w-full max-h-[70vh] rounded-xl"
          />
          <canvas ref={canvasRef} className="hidden" />

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={capture}
              className={cn(
                "w-16 h-16 rounded-full bg-white flex items-center justify-center",
                "hover:bg-neutral-200 active:scale-95 transition-all"
              )}
              aria-label="צלם"
            >
              <Aperture className="w-7 h-7 text-neutral-950" />
            </button>
            <button
              type="button"
              onClick={closeCamera}
              className={cn(
                "w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center",
                "hover:bg-neutral-700 transition-colors"
              )}
              aria-label="סגור מצלמה"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
