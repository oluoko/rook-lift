"use client";

import { deleteOwnAccount } from "@/actions/users";
import Confirmation from "@/components/confirmation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteAccount({
  userId,
  userEmail,
}: {
  userId: string;
  userEmail: string;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const router = useRouter();

  async function handleConfirmedDelete() {
    setIsLoading(true);

    try {
      await deleteOwnAccount({ userId });
      toast.success("Your account has been deleted successfully!");
      router.push("/goodbye");
    } catch (error) {
      toast.error(`Error deleting account: ${error}`);
    } finally {
      setIsLoading(false);
      setShowConfirmation(false);
    }
  }

  function handleClick() {
    setShowConfirmation(true);
  }

  function handleCancel() {
    setShowConfirmation(false);
  }
  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold">Delete Account</h3>
      <div className="block md:flex justify-between items-center">
        <p className="mb-4 text-sm text-muted-foreground">
          Once you delete your account, there is no going back. Please be
          certain.
        </p>
        <Button
          variant="destructive"
          onClick={handleClick}
          disabled={isLoading}
        >
          Delete Account
        </Button>
      </div>
      <Confirmation
        open={showConfirmation}
        confirmText={userEmail}
        confirmDesc={`This will permanently delete the user account for ${userEmail}. This action cannot be undone.`}
        onConfirm={handleConfirmedDelete}
        onCancel={handleCancel}
        isLoading={isLoading}
        actionText="Delete Account"
        loadingText="Deleting Account"
      />
    </Card>
  );
}
