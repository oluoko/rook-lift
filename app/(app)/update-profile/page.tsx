import { Meta } from "@/components/meta";
import UpdateUserForm from "../_components/update-profile-form";
import { redirect } from "next/navigation";
import { getFirstName, getNameFromEmail, normalizeName } from "@/lib/utils";
import DeleteAccount from "../_components/delete-account";
import { getSession } from "@/actions/users";

export const generateMetadata = () => {
  return Meta({
    title: "Update Profile",
    description: "Update your profile information.",
  });
};

export default async function UpdateProfilePage() {
  const session = await getSession();
  if (!session) return redirect("/");

  const name = getFirstName(
    session.user.name ?? normalizeName(getNameFromEmail(session.user.email)),
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold">Update Profile</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage {name}'s name and profile photo.
        </p>
      </div>

      <UpdateUserForm
        image={session.user.image ?? ""}
        name={
          session.user.name ??
          normalizeName(getNameFromEmail(session.user.email))
        }
      />

      <DeleteAccount userId={session.user.id} userEmail={session.user.email} />
    </div>
  );
}
