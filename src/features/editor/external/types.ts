import { ToolbarRef } from "../plugins/toolbar-plugin";

export type NonFunctionProperties<T> = {
  [K in keyof T as T[K] extends Function ? never : K]: T[K];
};

export type ToolbarProps = {
  editorRef: React.RefObject<ToolbarRef>;
};
