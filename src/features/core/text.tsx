import { cn } from "@/src/utilities/cn";
import { Text as RNText, TextProps as RNTextProps } from "react-native";

export interface TextProps extends RNTextProps {
  className?: string;
  light?: boolean;
  bold?: boolean;
}

export function Text(props: TextProps) {
  const { light, bold, ...textProps } = props;
  return (
    <RNText
      {...textProps}
      className={cn(
        "text-neutral-800 dark:text-neutral-50 font-system",
        light && "text-neutral-50",
        bold && "font-bold",
        textProps.className,
      )}
    />
  );
}
