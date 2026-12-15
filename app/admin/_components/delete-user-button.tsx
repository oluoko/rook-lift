"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import LoadingDots from "@/components/loading-dots";
import { TrashIcon } from "lucide-react";
import { deleteUser, deleteOwnAccount } from "@/actions/users";
import { toast } from "sonner";
import Confirmation from "@/components/confirmation";
import { UserRole } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function DeleteUserButton({
  userId,
  userEmail,
  role,
  currentUserId,
  currentUserRole,
}: {
  userId: string;
  userEmail: string;
  role: UserRole;
  currentUserId: string;
  currentUserRole: UserRole;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const router = useRouter();

  const isSelfDeletion = currentUserId === userId;

  const canDelete = (() => {
    if (isSelfDeletion) return true;

    if (currentUserRole === UserRole.SUPERADMIN) {
      return role !== UserRole.SUPERADMIN;
    }

    if (currentUserRole === UserRole.ADMIN) {
      return role === UserRole.USER;
    }

    return false;
  })();

  async function handleConfirmedDelete() {
    // Double-check permissions before deletion
    if (!canDelete) {
      toast.error("You don't have permission to delete this user");
      setShowConfirmation(false);
      return;
    }

    setIsLoading(true);

    try {
      let result;
      if (isSelfDeletion) {
        result = await deleteOwnAccount({ userId });
        toast.success("Your account has been deleted successfully!");
        router.push("/");
      } else {
        result = await deleteUser({ userId });
      }

      // For self-deletion, the user will be redirected, so no success toast needed
      if (!isSelfDeletion) {
        if (result?.error) {
          toast.error(`Error deleting user: ${result.error}`);
        } else {
          toast.success("User deleted successfully!");
        }
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      toast.error(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
      setShowConfirmation(false);
    }
  }

  function handleClick() {
    if (!canDelete) {
      // Provide specific feedback based on the situation
      if (currentUserRole === UserRole.USER && !isSelfDeletion) {
        toast.error("You don't have permission to delete other users");
      } else if (currentUserRole === UserRole.ADMIN && role !== UserRole.USER) {
        toast.error("Admins can only delete users with USER role");
      } else {
        toast.error("You don't have permission to delete this user");
      }
      return;
    }
    setShowConfirmation(true);
  }

  function handleCancel() {
    setShowConfirmation(false);
  }

  // Get appropriate button text based on permissions and action type
  const getButtonState = () => {
    if (isSelfDeletion) {
      return { disabled: false, text: "Delete Self" };
    }

    if (currentUserRole === UserRole.USER) {
      return { disabled: true, text: "No Permission" };
    }

    if (currentUserRole === UserRole.ADMIN && role !== UserRole.USER) {
      return { disabled: true, text: "Cannot Delete" };
    }

    if (!canDelete) {
      return { disabled: true, text: "Cannot Delete" };
    }

    return { disabled: false, text: "Delete User" };
  };

  const buttonState = getButtonState();

  // Get confirmation text and description based on action type
  const getConfirmationContent = () => {
    if (isSelfDeletion) {
      return {
        confirmText: userEmail,
        confirmDesc: `This will permanently delete your account (${userEmail}). You will be signed out and all your data will be lost. This action cannot be undone.`,
        actionText: "Delete My Account",
      };
    } else {
      return {
        confirmText: userEmail,
        confirmDesc: `This will permanently delete the user account for ${userEmail}. This action cannot be undone.`,
        actionText: "Delete User",
      };
    }
  };

  const confirmationContent = getConfirmationContent();

  return (
    <>
      <Button
        variant="destructive"
        onClick={handleClick}
        disabled={isLoading || buttonState.disabled}
      >
        <span>
          {isLoading ? (
            <LoadingDots
              text={isSelfDeletion ? "Deleting Self" : "Deleting User"}
            />
          ) : (
            buttonState.text
          )}
        </span>
        {!isLoading && <TrashIcon className="size-4" />}
      </Button>

      <Confirmation
        open={showConfirmation}
        confirmText={confirmationContent.confirmText}
        confirmDesc={confirmationContent.confirmDesc}
        onConfirm={handleConfirmedDelete}
        onCancel={handleCancel}
        isLoading={isLoading}
        actionText={confirmationContent.actionText}
        loadingText={isSelfDeletion ? "Deleting Self " : "Deleting User"}
      />
    </>
  );
}
