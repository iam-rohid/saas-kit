import { useCallback, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

export function CopyIconButton({
  copyText,
  onCopied,
  throttle = 1000,
  className,
}: {
  copyText: string;
  onCopied?: () => void;
  throttle?: number;
  className?: string;
}) {
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(async () => {
    setOpened(true);
    if (copied) {
      return;
    }

    try {
      await window.navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, throttle);
      onCopied?.();
    } catch (error) {
      toast.error("Failed to copy text", {
        description: error instanceof Error ? error.message : String(error),
      });
    }
  }, [copied, copyText, onCopied, throttle]);

  return (
    <Tooltip delayDuration={0} open={opened}>
      <TooltipTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className={className}
          onClick={handleCopy}
          onMouseEnter={() => setOpened(true)}
          onMouseLeave={() => setOpened(false)}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </Button>
      </TooltipTrigger>
      <TooltipContent className="pointer-events-none">
        {copied ? "Copied" : "Copy"}
      </TooltipContent>
    </Tooltip>
  );
}
