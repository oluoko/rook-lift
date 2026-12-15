export default function CustomSeparator({ text }: { text?: string }) {
  return (
    <div className="flex items-center justify-between gap-2 w-min-max my-2">
      <div
        className={`h-[1px] w-[30%] md:w-[37%] bg-foreground/30 rounded-xl`}
      ></div>
      <div className="text-xs text-muted-foreground">{text ? text : "Or"}</div>
      <div
        className={`h-[1px] w-[30%] md:w-[37%] bg-foreground/30 rounded-xl`}
      ></div>
    </div>
  );
}
