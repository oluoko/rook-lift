import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import LoadingDots from "@/components/loading-dots";

export default function SubmitButton({
  text,
  loadingText,
}: {
  text: string;
  loadingText: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <LoadingDots text={loadingText} /> : text}
    </Button>
  );
}
