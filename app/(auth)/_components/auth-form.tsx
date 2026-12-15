import React, { ReactNode } from "react";

export default function AuthForm({
  children,
  title,
  desc,
}: {
  children: ReactNode;
  title: string;
  desc?: string;
}) {
  return (
    <div className="grid gap-2 md:gap-4">
      <div className="text-center">
        <div className="text-2xl font-bold">{title}</div>
        <div className="text-md text-muted-foreground my-2">{desc}</div>
      </div>
      <div className="my-2 md:my-4">{children}</div>
    </div>
  );
}
