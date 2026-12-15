import LoadingDots from "@/components/loading-dots";
import { Loader2 } from "lucide-react";

export default function DeletingLoader() {
  return (
    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center rounded-lg z-10 text-white">
      <Loader2 className="size-6 md:size-8 animate-spin" />
      <LoadingDots text="Deleting" spinner={false} />
    </div>
  );
}
