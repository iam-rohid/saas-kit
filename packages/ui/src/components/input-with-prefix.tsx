import React from "react";

import { cn } from "../lib/utils";
import { Input } from "./input";

export function InputWithPrefix({
  className,
  containerClassName,
  prefix,
  ...reset
}: React.ComponentProps<typeof Input> & {
  containerClassName?: string;
  prefix: string;
}) {
  return (
    <div className={cn("flex", containerClassName)}>
      <div className="flex h-9 items-center rounded-l-md border border-r-0 bg-secondary px-3 text-base text-muted-foreground md:text-sm">
        {prefix}
      </div>
      <Input
        placeholder="acme"
        className={cn("flex-1 rounded-l-none", className)}
        {...reset}
      />
    </div>
  );
}
