import React, { PropsWithChildren, useEffect } from "react";
import { EditorState, useToolbarState } from "../useToolbarState";
import { NonFunctionProperties } from "../toolbar/types";

type ToolbarContextProps = PropsWithChildren<{
  sync: (state: NonFunctionProperties<EditorState>) => void;
}>;

export const ToolbarContext = ({ children, sync }: ToolbarContextProps) => {
  const set = useToolbarState((state) => state.set);
  const fontSize = useToolbarState((state) => state.fontSize);

  useEffect(() => {
    set("fontSizeInputValue", fontSize.slice(0, -2));
  }, [fontSize]);

  return (
    <>
      <ToolbarSync sync={sync} />
      {children}
    </>
  );
};

function ToolbarSync({ sync }: Pick<ToolbarContextProps, "sync">) {
  const { set, syncAll, reset, ...state } = useToolbarState((state) => state);
  useEffect(() => {
    if (sync) {
      sync(state);
    }
  }, [sync, state]);
  return null;
}
