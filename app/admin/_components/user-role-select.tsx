"use client";

import { UserRole } from "@/lib/types";
import { useState } from "react";
import { admin } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Confirmation from "@/components/confirmation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function UserRoleSelect({
  userId,
  role,
  userEmail,
  currentUserId,
  currentUserRole,
}: {
  userId: string;
  role: UserRole;
  userEmail: string;
  currentUserId: string;
  currentUserRole: UserRole;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
  const router = useRouter();

  // Only SUPERADMINs can change roles, and users can't change their own role
  const canChangeRole =
    currentUserRole === UserRole.SUPERADMIN &&
    currentUserId !== userId &&
    role !== UserRole.SUPERADMIN;

  async function handleValueChange(newRole: UserRole) {
    // If the role hasn't actually changed, do nothing
    if (newRole === role) return;

    const hasPermission = await admin.hasPermission({
      permissions: {
        user: ["set-role"],
      },
    });

    if (hasPermission.error) return toast.error("Forbidden");

    // Store the pending role and show confirmation
    setPendingRole(newRole);
    setShowConfirmation(true);
  }

  async function handleConfirmedRoleChange() {
    if (!pendingRole) return;

    await admin.setRole({
      userId,
      role: pendingRole,
      fetchOptions: {
        onRequest: () => {
          setIsLoading(true);
        },
        onResponse: () => {
          setIsLoading(false);
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
        onSuccess: () => {
          toast.success("User role updated");
          router.refresh();
        },
      },
    });

    setShowConfirmation(false);
    setPendingRole(null);
  }

  function handleCancel() {
    setShowConfirmation(false);
    setPendingRole(null);
  }

  // If user can't change role, show as read-only badge
  if (!canChangeRole) {
    return (
      <Badge
        variant={
          role === UserRole.SUPERADMIN
            ? "destructive"
            : role === UserRole.ADMIN
              ? "default"
              : "secondary"
        }
        className="w-fit"
      >
        {role}
      </Badge>
    );
  }

  return (
    <>
      <Select
        value={role}
        onValueChange={(value) => handleValueChange(value as UserRole)}
        disabled={isLoading}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select user role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={UserRole.USER}>USER</SelectItem>
          <SelectItem value={UserRole.ADMIN}>ADMIN</SelectItem>
          <SelectItem value={UserRole.SUPERADMIN}>SUPERADMIN</SelectItem>
        </SelectContent>
      </Select>

      <Confirmation
        open={showConfirmation}
        confirmText={userEmail}
        confirmDesc={`This will change ${userEmail}'s role from ${role} to ${pendingRole}.`}
        onConfirm={handleConfirmedRoleChange}
        onCancel={handleCancel}
        isLoading={isLoading}
        actionText={`Change to ${pendingRole}`}
        loadingText="Updating Role"
      />
    </>
  );
}
