import BackButton from "@/components/back-button";
import { Meta } from "@/components/meta";

export const generateMetadata = () => {
  return Meta({
    title: "Settings - Admin",
    description: "Manage the application's settings for Rook Lift.",
  });
};

export default async function AdminSettingsPage() {
  return (
    <>
      <div className="flex justify-between items-center">
        <BackButton small className="mr-2" />
        <h3 className="text-2xl">Settings</h3>
      </div>
      <div className="p-4">
        <p>Manage your application settings here.</p>
        <div className="border-dashed border-orange-500 text-3xl">
          Coming Soon...
        </div>
      </div>
    </>
  );
}
