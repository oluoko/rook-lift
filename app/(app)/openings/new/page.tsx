import { redirect } from "next/navigation";
import { getSession } from "@/actions/users";
import LineBuilder from "@/components/openings/line-builder";
import { Meta } from "@/components/meta";

export const generateMetadata = () =>
  Meta({
    title: "Create a Line",
    description: "Add an opening line to your repertoire.",
  });

export default async function NewLinePage() {
  if (!(await getSession())) redirect("/login");

  return <LineBuilder />;
}
