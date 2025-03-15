import { PropsWithChildren, createContext, useContext } from "react";

type CustomHandlerCtxProps = {
  handleImageDelete: (url: string) => void;
  handleEditExcalidrawData: (nodeKey: string, data: string) => void;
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
  handleEditExcalidrawData,
}: PropsWithChildren<CustomHandlerCtxProps>) {
  return (
    <CustomHandlerCtx.Provider
      value={{ handleImageDelete, handleEditExcalidrawData }}
    >
      {children}
    </CustomHandlerCtx.Provider>
  );
}
