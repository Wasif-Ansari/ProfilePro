"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const STYLES = [
  "Formal Suit",
  "Blazer + White Background",
  "Corporate Casual",
] as const;

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [style, setStyle] = useState<(typeof STYLES)[number]>(STYLES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"upload" | "camera">("upload");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const router = useRouter();

  const onDrop = useCallback((f: FileList | null) => {
    if (!f || f.length === 0) return;
    const picked = f.item(0)!;
    setFile(picked);
  }, []);

  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  // Start camera when switching to camera mode
  useEffect(() => {
    async function startCamera() {
      try {
        setCameraError(null);
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Unable to access camera";
        setCameraError(msg);
      }
    }
    function stopCamera() {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
    }
    if (mode === "camera") {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [mode]);

  async function captureFrame(): Promise<File | null> {
    const video = videoRef.current;
    if (!video) return null;
    const w = video.videoWidth;
    const h = video.videoHeight;
    if (!w || !h) return null;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
  // Mirror horizontally to match user-facing preview
  ctx.translate(w, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0, w, h);
  // Reset transform (not strictly necessary since canvas is discarded)
  ctx.setTransform(1, 0, 0, 1, 0, 0);
    const blob: Blob = await new Promise((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Failed to capture"))), "image/png", 0.95)
    );
    const f = new File([blob], "capture.png", { type: "image/png" });
    // Stop camera after capture to free device
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    return f;
  }

  async function onSubmit() {
    try {
      setLoading(true);
      setError(null);
      if (!file) {
        setError("Please upload an image.");
        return;
      }

      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const res = reader.result as string; // data:*/*;base64,....
          const comma = res.indexOf(",");
          resolve(res.substring(comma + 1));
        };
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      });

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ image: base64, style, mimeType: file.type || "image/png" }),
      });
      if (!res.ok) {
        const t = await res.json().catch(() => ({}));
        throw new Error(t.error || `Request failed (${res.status})`);
      }
      const data = (await res.json()) as { imageBase64: string };
      sessionStorage.setItem("generated_image_base64", data.imageBase64);
      router.push("/result");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen container mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Create your headshot</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Upload or capture your selfie</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-3 flex gap-2">
              <Button variant={mode === "upload" ? "default" : "secondary"} onClick={() => setMode("upload")}>Upload</Button>
              <Button variant={mode === "camera" ? "default" : "secondary"} onClick={() => { setFile(null); setMode("camera"); }}>Camera</Button>
            </div>

            {mode === "upload" ? (
              <label
                className="flex items-center justify-center h-56 border-2 border-dashed rounded-md cursor-pointer bg-muted/40"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  onDrop(e.dataTransfer.files);
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  className="hidden"
                  onChange={(e) => onDrop(e.target.files)}
                />
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl} alt="preview" className="h-full object-contain" />
                ) : (
                  <span>Drag & drop or click to select (one image)</span>
                )}
              </label>
            ) : (
              <div className="space-y-3">
                {file ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl || ""} alt="capture" className="h-56 object-contain w-full rounded-md border" />
                ) : (
                  <video
                    ref={videoRef}
                    className="h-56 w-full rounded-md border bg-black object-contain transform -scale-x-100"
                    playsInline
                    muted
                  />
                )}
                {cameraError && <p className="text-sm text-red-600">{cameraError}</p>}
                <div className="flex gap-2">
                  {!file ? (
                    <Button
                      type="button"
                      onClick={async () => {
                        const f = await captureFrame();
                        if (f) setFile(f);
                      }}
                    >
                      Capture
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setFile(null);
                        setMode("camera"); // will restart camera via effect
                      }}
                    >
                      Retake
                    </Button>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

  <Card>
          <CardHeader>
            <CardTitle>Choose a style</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={style} onValueChange={(v: string) => setStyle(v as (typeof STYLES)[number])}>
              <SelectTrigger>
                <SelectValue placeholder="Select a style" />
              </SelectTrigger>
              <SelectContent>
                {STYLES.map((s) => (
                  <SelectItem key={s} value={s as string}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button disabled={loading} onClick={onSubmit} className="w-full">
              {loading ? "Your AI Photoshoot is in progress... 📸" : "Generate"}
            </Button>

            {error && <p className="text-red-600 text-sm">{error}</p>}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
