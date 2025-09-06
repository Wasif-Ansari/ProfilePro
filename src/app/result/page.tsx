"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { downloadBase64Image } from "@/lib/download";

export default function ResultPage() {
  const [img, setImg] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const data = sessionStorage.getItem("generated_image_base64");
    if (data) setImg(data);
  }, []);

  return (
    <main className="min-h-screen container mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Your headshot</h1>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Generated Headshot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/png;base64,${img}`}
              alt="Generated headshot"
              className="w-full rounded-md border shadow-sm"
            />
          ) : (
            <p>Nothing here yet. Try generating one.</p>
          )}
          <div className="flex gap-3">
            <Button disabled={!img} onClick={() => img && downloadBase64Image(img, "headshot.png")}>
              Download
            </Button>
            <Button variant="secondary" onClick={() => router.push("/upload")}>Try Another</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
