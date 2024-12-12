export type HeaderButtonProps = {
  /**
   * Tint color for the header.
   */
  tintColor?: string;
  /**
   * Whether it's possible to navigate back in stack.
   */
  canGoBack?: boolean;
};

export interface CustomBackHeaderButtonProps extends HeaderButtonProps {
  /**
   * Where to navigate back to.
   */
  href: (id?: string, parentId?: string) => string;
}
