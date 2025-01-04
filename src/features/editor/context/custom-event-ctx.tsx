import { PropsWithChildren, createContext, useContext } from "react";

type CustomHandlerCtxProps = {
  handleImageDelete: (url: string) => void;
};

const CustomHandlerCtx = createContext<CustomHandlerCtxProps | undefined>(
  undefined,
);

export function useCustomHandlerCtx() {
  const ctx = useContext(CustomHandlerCtx);
  if (!ctx) {
    throw new Error(
      "useCustomHandlerCtx must be used within CustomHandlerCtxProvider",
    );
  }
  return ctx;
}

export default CustomHandlerCtx;

export function CustomHandlerCtxProvider({
  children,
  handleImageDelete,
}: PropsWithChildren<CustomHandlerCtxProps>) {
  return (
    <CustomHandlerCtx.Provider value={{ handleImageDelete }}>
      {children}
    </CustomHandlerCtx.Provider>
  );
}
