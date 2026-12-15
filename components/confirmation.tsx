"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import LoadingDots from "@/components/loading-dots";

interface ConfirmationProps {
  open: boolean;
  confirmText: string;
  confirmDesc?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
  actionText?: string;
  loadingText?: string;
}

export default function Confirmation({
  open,
  confirmText,
  confirmDesc,
  onConfirm,
  onCancel,
  isLoading = false,
  actionText = "Confirm",
  loadingText = "Confirming",
}: ConfirmationProps) {
  const [input, setInput] = useState("");
  const match = input === confirmText;

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setInput("");
      onCancel();
    }
  };

  const handleConfirm = () => {
    if (match && !isLoading) {
      setInput("");
      onConfirm();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            {confirmDesc ? (
              <>{confirmDesc}</>
            ) : (
              <>This action cannot be undone.</>
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <p className="text-sm font-medium">
              Please type{" "}
              <span className="font-bold">&quot;{confirmText}&quot;</span> to
              confirm.
            </p>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Type "${confirmText}" to confirm`}
              disabled={isLoading}
            />
          </div>
        </div>
        <DialogFooter className="grid grid-cols-2 gap-4">
          <Button variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={!match || isLoading}
          >
            {isLoading ? <LoadingDots text={loadingText} /> : actionText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
