"use client";

import Cropper from "react-easy-crop";
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ZoomIn, ZoomOut, RotateCw, Check, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ImageCropperProps {
  imageSrc: string;
  onComplete: (blob: Blob, previewUrl: string) => void;
  onCancel: () => void;
  outputSize?: number; // final px dimension (square), default 400
  quality?: number; // 0–1 webp quality, default 0.88
}

// ─── Canvas helper ────────────────────────────────────────────────────────────

async function getCroppedBlob(
  imageSrc: string,
  pixelCrop: CropArea,
  rotation: number,
  outputSize: number,
  quality: number,
): Promise<Blob> {
  const image = await createImageBitmap(
    await fetch(imageSrc).then((r) => r.blob()),
  );

  const canvas = document.createElement("canvas");
  canvas.width = outputSize;
  canvas.height = outputSize;
  const ctx = canvas.getContext("2d")!;

  // Translate to center, rotate, then draw the cropped region
  ctx.save();
  ctx.translate(outputSize / 2, outputSize / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.translate(-outputSize / 2, -outputSize / 2);

  const scaleX = outputSize / pixelCrop.width;
  const scaleY = outputSize / pixelCrop.height;
  const scale = Math.min(scaleX, scaleY);

  const offsetX = (outputSize - pixelCrop.width * scale) / 2;
  const offsetY = (outputSize - pixelCrop.height * scale) / 2;

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    offsetX,
    offsetY,
    pixelCrop.width * scale,
    pixelCrop.height * scale,
  );

  ctx.restore();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Canvas is empty"))),
      "image/webp",
      quality,
    );
  });
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ImageCropper({
  imageSrc,
  onComplete,
  onCancel,
  outputSize = 400,
  quality = 0.88,
}: ImageCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<CropArea | null>(
    null,
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const onCropComplete = useCallback(
    (_: unknown, pixels: CropArea) => setCroppedAreaPixels(pixels),
    [],
  );

  const handleConfirm = async () => {
    if (!croppedAreaPixels) return;
    setIsProcessing(true);
    try {
      const blob = await getCroppedBlob(
        imageSrc,
        croppedAreaPixels,
        rotation,
        outputSize,
        quality,
      );
      const previewUrl = URL.createObjectURL(blob);
      onComplete(blob, previewUrl);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Crop canvas */}
      <div className="relative w-full h-72 rounded-xl overflow-hidden bg-black/80">
        <Cropper
          image={imageSrc}
          crop={crop}
          zoom={zoom}
          rotation={rotation}
          aspect={1}
          cropShape="round"
          showGrid={false}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 px-1">
        {/* Zoom */}
        <div className="flex items-center gap-3">
          <ZoomOut className="size-4 text-muted-foreground shrink-0" />
          <Slider
            min={1}
            max={3}
            step={0.01}
            value={[zoom]}
            onValueChange={(v) => setZoom(typeof v === "number" ? v : v[0])}
            className="flex-1"
          />
          <ZoomIn className="size-4 text-muted-foreground shrink-0" />
        </div>

        {/* Rotation */}
        <div className="flex items-center gap-3">
          <RotateCw className="size-4 text-muted-foreground shrink-0" />
          <Slider
            min={-180}
            max={180}
            step={1}
            value={[rotation]}
            onValueChange={(v) => setRotation(typeof v === "number" ? v : v[0])}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-10 text-right shrink-0">
            {rotation}°
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onCancel}
          disabled={isProcessing}
        >
          <X className="size-4 mr-1.5" />
          Cancel
        </Button>
        <Button
          type="button"
          className="flex-1"
          onClick={handleConfirm}
          disabled={isProcessing}
        >
          <Check className="size-4 mr-1.5" />
          {isProcessing ? "Processing…" : "Apply"}
        </Button>
      </div>
    </div>
  );
}
