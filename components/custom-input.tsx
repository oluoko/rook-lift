import { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface UpdatedProps extends ComponentProps<"input"> {
  label?: string;
  Icon?: ReactNode;
}

export default function CustomInput({
  className,
  type,
  label,
  ...props
}: UpdatedProps) {
  return (
    <div className="flex gap-2 md:gap-4 items-center rounded-lg border h-min-[52px] md:h-min-[60px]">
      {props.Icon && <div className="mt-6">{props.Icon}</div>}
      <div className="flex flex-col gap-1 w-full">
        {label && <Label className="text-sm font-medium p-2">{label}</Label>}
        <Input
          className={cn(
            "border-none bg-transparent shadow-none outline-none",
            className
          )}
          type={type}
          {...props}
        />
      </div>
    </div>
  );
}
