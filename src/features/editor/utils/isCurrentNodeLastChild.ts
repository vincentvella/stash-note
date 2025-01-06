import { $getRoot, $getSelection } from "lexical";

export function getIsCurrentNodeLastChild() {
  const root = $getRoot();
  const lastRootChild = root.getLastChild();
  let selection = $getSelection();
  let isCurrentNodeLastChild = false;
  if (selection) {
    isCurrentNodeLastChild =
      (selection.getNodes().at(-1)?.getParent()?.is(lastRootChild) ||
        selection.getNodes().at(-1)?.getParent()?.is(root)) ??
      false;
  }
  return isCurrentNodeLastChild;
}
