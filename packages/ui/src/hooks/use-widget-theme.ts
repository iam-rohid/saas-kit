import { useMemo } from "react";
import Color from "color";

import type { ChatWidgetConfig } from "@acme/db/schema";
import { defaultChatWidgetConfig } from "@acme/db/schema";

export const useWidgetThemeColorVariables = (
  chatWidgetConfig: ChatWidgetConfig = defaultChatWidgetConfig,
  theme: "dark" | "light" = "light",
): [string, string][] => {
  const isDark = theme === "dark";

  const brandColor = useMemo(() => {
    if (isDark) {
      return Color(
        chatWidgetConfig.brandColorDark ?? chatWidgetConfig.brandColor,
      );
    }
    return Color(chatWidgetConfig.brandColor);
  }, [isDark, chatWidgetConfig.brandColor, chatWidgetConfig.brandColorDark]);

  const userMessageBubbleColor = useMemo(() => {
    if (isDark) {
      return Color(
        chatWidgetConfig.userMessageBubbleColorDark ??
          chatWidgetConfig.userMessageBubbleColor,
      );
    }
    return Color(chatWidgetConfig.userMessageBubbleColor);
  }, [
    isDark,
    chatWidgetConfig.userMessageBubbleColor,
    chatWidgetConfig.userMessageBubbleColorDark,
  ]);

  const brandForegroundColor = useMemo(() => {
    if (brandColor.isDark()) {
      return "#ffffff";
    }
    return "#000000";
  }, [brandColor]);

  const userMessageBubbleForegroundColor = useMemo(() => {
    if (userMessageBubbleColor.isDark()) {
      return "#ffffff";
    }
    return "#000000";
  }, [userMessageBubbleColor]);

  return [
    ["--primary", brandColor.hex()],
    ["--primary-foreground", brandForegroundColor],
    ["--user-message-bubble", userMessageBubbleColor.hex()],
    ["--user-message-bubble-foreground", userMessageBubbleForegroundColor],
  ];
};
