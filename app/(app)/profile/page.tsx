import { Meta } from "@/components/meta";
import { redirect } from "next/navigation";
import {
  defaultProfileImage,
  formatDate,
  getFirstName,
  getInitials,
  getNameFromEmail,
  normalizeName,
} from "@/lib/utils";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { getSession } from "@/actions/users";
import DeleteAccount from "../_components/delete-account";
import { Badge } from "@/components/ui/badge";

export const generateMetadata = async () => {
  const session = await getSession();
  if (!session) return redirect("/login");

  return Meta({
    title: `${
      getFirstName(session.user.name) ??
      normalizeName(getNameFromEmail(session.user.email))
    }'s Profile`,
    description: "Manage your profile settings and preferences.",
  });
};

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) return redirect("/login");

  const name =
    session.user.name || normalizeName(getNameFromEmail(session.user.email));

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="relative rounded-full border border-border hover:border-primary transition-colors shrink-0 size-16 md:size-20">
          <img
            src={
              session.user.image ??
              defaultProfileImage({ email: session.user.email })
            }
            alt="Profile"
            className="rounded-full size-full object-cover"
          />
          {!session.user.image && (
            <div className="rounded-full size-full absolute inset-0 z-10 flex text-lg text-background bg-background/5 font-bold items-center justify-center">
              {getInitials(name)}
            </div>
          )}
        </div>
        <div>
          <h2 className="text-xl font-semibold">{name}</h2>
          <p className="text-sm text-muted-foreground">{session.user.email}</p>
          <Badge variant="outline" className="mt-1 text-xs capitalize">
            {session.user.role?.toLowerCase()}
          </Badge>
        </div>
      </div>

      {/* Info */}
      <div className="grid gap-3 text-sm">
        <div className="flex justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">Member since</span>
          <span className="font-medium">
            {formatDate(session.user.createdAt)}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">Email</span>
          <span className="font-medium">{session.user.email}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">Role</span>
          <span className="font-medium capitalize">
            {session.user.role?.toLowerCase()}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Link
          href="/update-profile"
          className={buttonVariants({ variant: "outline" })}
        >
          Update Profile
        </Link>
        <Link
          href="/change-password"
          className={buttonVariants({ variant: "outline" })}
        >
          Change Password
        </Link>
      </div>

      {/* Danger zone */}
      <DeleteAccount userId={session.user.id} userEmail={session.user.email} />
    </div>
  );
}
