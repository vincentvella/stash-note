import { cn } from "@/src/utilities/cn";
import { Text as RNText, TextProps as RNTextProps } from "react-native";

export interface TextProps extends RNTextProps {
  className?: string;
  light?: boolean;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean | "single" | "thick" | "double";
  strikethrough?: boolean;
}

export function Text(props: TextProps) {
  const { light, bold, italic, underline, strikethrough, ...textProps } = props;
  return (
    <RNText
      {...textProps}
      className={cn(
        "text-neutral-800 dark:text-neutral-50 font-system",
        light && "text-neutral-50",
        bold && "font-bold",
        italic && "font-italic",
        underline && "underline",
        strikethrough && "line-through",
        textProps.className,
      )}
    />
  );
}
