import React, { PropsWithChildren, useEffect } from "react";
import { EditorState, useToolbarState } from "../store";

type ToolbarContextProps = PropsWithChildren<{
  sync: (state: Omit<EditorState, "set">) => void;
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
  const { set, ...state } = useToolbarState((state) => state);
  useEffect(() => {
    if (sync) {
      sync(state);
    }
  }, [sync, state]);
  return null;
}
