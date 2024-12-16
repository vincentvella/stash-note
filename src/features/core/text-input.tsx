import { cn } from "@/src/utilities/cn";
import { LegacyRef, forwardRef } from "react";
import {
  NativeMethods,
  TextInput as RNTextInput,
  TextInputComponent,
  TextInputProps,
} from "react-native";
import { TimerMixin } from "react-native/types/private/TimerMixin";

export type TextInputType = NativeMethods &
  TimerMixin &
  typeof TextInputComponent;

export const TextInput = forwardRef<TextInputType, TextInputProps>(
  (props, ref) => {
    const { className, ...textInputProps } = props;
    return (
      <RNTextInput
        ref={ref as LegacyRef<RNTextInput>}
        className={cn(
          "text-neutral-800 dark:text-neutral-50 text-2xl py-2 font-system placeholder:text-neutral-400 p-1",
          className,
        )}
        {...textInputProps}
      />
    );
  },
);
