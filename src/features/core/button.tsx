import { cn } from "@/src/utilities/cn";
import { useRouter } from "expo-router";
import { cssInterop } from "nativewind";
import { PropsWithChildren } from "react";
import { ActivityIndicator, Text, TextProps } from "react-native";
import { PressableScale } from "react-native-pressable-scale";
import type { PressableScaleProps } from "react-native-pressable-scale";

const BaseButton = cssInterop(PressableScale, {
  className: "style",
});

interface BaseButtonProps
  extends PropsWithChildren<Omit<PressableScaleProps, "children">> {
  loading?: boolean;
  disabled?: boolean;
  textProps?: TextProps & { className?: string };
  icon?: React.ReactElement;
  textDropShadow?: boolean;
}

interface ButtonSpecificProps extends BaseButtonProps {
  onPress: () => void;
  href?: undefined;
}

interface LinkSpecificProps extends BaseButtonProps {
  href: string;
  onPress?: undefined;
}

interface WrapperButtonProps extends BaseButtonProps {
  title?: undefined;
  children: React.ReactNode;
}

interface TextButtonProps extends BaseButtonProps {
  title?: string;
  children?: undefined;
}

export type ButtonProps = (LinkSpecificProps | ButtonSpecificProps) &
  (WrapperButtonProps | TextButtonProps);

const Button: React.FC<ButtonProps> = (props) => {
  const {
    disabled,
    href,
    onPress,
    children,
    title,
    textProps = {},
    loading,
    className,
    textDropShadow,
    ...rest
  } = props;
  const router = useRouter();
  const handlePress = () => {
    if (href) {
      router.push(href);
    } else {
      onPress?.();
    }
  };

  return (
    <BaseButton
      {...rest}
      disabled={disabled}
      className={cn("flex flex-row items-center justify-center", className)}
      onPress={handlePress}
    >
      {!loading && props.icon}
      {loading && <ActivityIndicator className="dark:color-gray-200" />}
      {(children ?? title) && (
        <>
          {children && children}
          {!children && !!title && (
            <>
              {!!textDropShadow && (
                <Text
                  aria-hidden
                  className={cn(
                    "absolute top-[2px] left-[4px] text-center color-black",
                  )}
                >
                  {title}
                </Text>
              )}
              <Text
                {...textProps}
                className={cn(
                  "text-center dark:text-gray-200",
                  textProps.className,
                )}
              >
                {title}
              </Text>
            </>
          )}
        </>
      )}
    </BaseButton>
  );
};

Button.displayName = "Button";
export default Button;
