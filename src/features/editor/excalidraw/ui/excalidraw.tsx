"use dom";

import "../../../../../global.css";
import "./excalidraw.css";
import { Excalidraw, MainMenu } from "@excalidraw/excalidraw";
import { AppState, BinaryFiles } from "@excalidraw/excalidraw/types/types";
import * as React from "react";
import { useEffect, useRef } from "react";
import { ExcalidrawInitialElements } from "../types";

type Props = {
  // closeOnClickOutside?: boolean;
  /**
   * The initial set of elements to draw into the scene
   */
  initialElements: ExcalidrawInitialElements;
  /**
   * The initial set of elements to draw into the scene
   */
  initialAppState: AppState;
  /**
   * The initial set of elements to draw into the scene
   */
  initialFiles: BinaryFiles;
  onChange: (
    elements: ExcalidrawInitialElements,
    appState: AppState,
    files: BinaryFiles,
  ) => void;
  /**
   * The width of the modal
   */
  width: number;
  /**
   * The height of the modal
   */
  height: number;
};

/**
 * @explorer-desc
 * A component which renders a modal with Excalidraw (a painting app)
 * which can be used to export an editable image
 */
export default function ExcalidrawModalContent({
  initialElements,
  initialAppState,
  initialFiles,
  width,
  height,
  onChange,
}: Props) {
  const excaliDrawModelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (excaliDrawModelRef.current !== null) {
      excaliDrawModelRef.current.focus();
    }
  }, []);

  return (
    <div style={{ width, height: height - 40 }} className="bg-black">
      <Excalidraw
        onChange={onChange}
        isCollaborating={false}
        onLinkOpen={console.log}
        initialData={{
          appState: initialAppState || { isLoading: false },
          elements: initialElements,
          files: initialFiles,
        }}
      >
        <MainMenu>
          <MainMenu.DefaultItems.ClearCanvas />
          <MainMenu.Separator />
          <MainMenu.DefaultItems.ToggleTheme />
          <MainMenu.Separator />
          <MainMenu.DefaultItems.ChangeCanvasBackground />
        </MainMenu>
      </Excalidraw>
    </div>
  );
}
