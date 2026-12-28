import { redirect } from "next/navigation";
import { getSession } from "@/actions/users";
import LineBuilder from "@/components/openings/line-builder";

export default async function NewLinePage() {
  if (!(await getSession())) redirect("/login");

  return <LineBuilder />;
}
