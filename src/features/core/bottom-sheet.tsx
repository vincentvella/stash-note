import { default as OGBottomSheet } from "@gorhom/bottom-sheet";
import { cssInterop } from "nativewind";

export type BottomSheet = OGBottomSheet;

export const BottomSheet = cssInterop(OGBottomSheet, {
  className: "style",
  handleIndicatorClassName: "handleIndicatorStyle",
  backgroundClassName: "backgroundStyle",
});
