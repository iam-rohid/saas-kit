import type { ReactNode } from "react";
import { Loader2Icon } from "lucide-react";

import { cn } from "@acme/ui/lib/utils";

export default function ButtonLoader({
  loading,
  className,
  children,
}: {
  loading?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  if (!loading) return children;
  return <Loader2Icon className={cn("animate-spin", className)} />;
}
