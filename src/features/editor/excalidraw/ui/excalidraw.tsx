"use dom";

import "../../../../../global.css";
import "./excalidraw.css";

import { Excalidraw, MainMenu } from "@excalidraw/excalidraw";
import {
  AppState,
  BinaryFiles,
  ExcalidrawImperativeAPI,
} from "@excalidraw/excalidraw/types/types";
import * as React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  /**
   * Callback when closing and discarding the new changes
   */
  onClose: () => void;
  /**
   * Completely remove Excalidraw component
   */
  onDelete: () => void;
  /**
   * Callback when the save button is clicked
   */
  onSave: (
    elements: ExcalidrawInitialElements,
    appState: Partial<AppState>,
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

const useCallbackRefState = () => {
  const [refValue, setRefValue] =
    React.useState<ExcalidrawImperativeAPI | null>(null);
  const refCallback = React.useCallback(
    (value: ExcalidrawImperativeAPI | null) => setRefValue(value),
    [],
  );
  return [refValue, refCallback] as const;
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
  onSave,
  onDelete,
  width,
  height,
}: Props) {
  const excaliDrawModelRef = useRef<HTMLDivElement | null>(null);
  const [excalidrawAPI, excalidrawAPIRefCallback] = useCallbackRefState();
  const [elements, setElements] =
    useState<ExcalidrawInitialElements>(initialElements);
  const [files, setFiles] = useState<BinaryFiles>(initialFiles);

  useEffect(() => {
    if (excaliDrawModelRef.current !== null) {
      excaliDrawModelRef.current.focus();
    }
  }, []);

  // useEffect(() => {
  //   let modalOverlayElement: HTMLElement | null = null;
  //
  //   // const clickOutsideHandler = (event: MouseEvent) => {
  //   //   const target = event.target;
  //   //   if (
  //   //     excaliDrawModelRef.current !== null &&
  //   //     isDOMNode(target) &&
  //   //     !excaliDrawModelRef.current.contains(target) &&
  //   //     closeOnClickOutside
  //   //   ) {
  //   //     onDelete();
  //   //   }
  //   // };
  //
  //   if (excaliDrawModelRef.current !== null) {
  //     modalOverlayElement = excaliDrawModelRef.current?.parentElement;
  //     if (modalOverlayElement !== null) {
  //       modalOverlayElement?.addEventListener("click", clickOutsideHandler);
  //     }
  //   }
  //
  //   return () => {
  //     if (modalOverlayElement !== null) {
  //       modalOverlayElement?.removeEventListener("click", clickOutsideHandler);
  //     }
  //   };
  // }, [closeOnClickOutside, onDelete]);

  useLayoutEffect(() => {
    const currentModalRef = excaliDrawModelRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onDelete();
      }
    };

    if (currentModalRef !== null) {
      currentModalRef.addEventListener("keydown", onKeyDown);
    }

    return () => {
      if (currentModalRef !== null) {
        currentModalRef.removeEventListener("keydown", onKeyDown);
      }
    };
  }, [elements, files, onDelete]);

  const save = () => {
    if (elements && elements.filter((el) => !el.isDeleted).length > 0) {
      const appState = excalidrawAPI?.getAppState();
      // We only need a subset of the state
      const partialState: Partial<AppState> = {
        exportBackground: appState?.exportBackground,
        exportScale: appState?.exportScale,
        exportWithDarkMode: appState?.theme === "dark",
        isBindingEnabled: appState?.isBindingEnabled,
        isLoading: appState?.isLoading,
        name: appState?.name,
        theme: appState?.theme,
        viewBackgroundColor: appState?.viewBackgroundColor,
        viewModeEnabled: appState?.viewModeEnabled,
        zenModeEnabled: appState?.zenModeEnabled,
        zoom: appState?.zoom,
      };
      onSave(elements, partialState, files);
    } else {
      // delete node if the scene is clear
      onDelete();
    }
  };

  // function ShowDiscardDialog(): JSX.Element {
  //   return (
  //     <Modal
  //       title="Discard"
  //       onClose={() => {
  //         setDiscardModalOpen(false);
  //       }}
  //       closeOnClickOutside={false}
  //     >
  //       Are you sure you want to discard the changes?
  //       <div className="ExcalidrawModal__discardModal">
  //         <Button
  //           onClick={() => {
  //             setDiscardModalOpen(false);
  //             onClose();
  //           }}
  //         >
  //           Discard
  //         </Button>{" "}
  //         <Button
  //           onClick={() => {
  //             setDiscardModalOpen(false);
  //           }}
  //         >
  //           Cancel
  //         </Button>
  //       </div>
  //     </Modal>
  //   );
  // }

  const onChange = (
    els: ExcalidrawInitialElements,
    _: AppState,
    fls: BinaryFiles,
  ) => {
    setElements(els);
    setFiles(fls);
  };

  return (
    <div style={{ width, height: height - 40 }} className="bg-black">
      <Excalidraw
        onChange={onChange}
        excalidrawAPI={excalidrawAPIRefCallback}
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
// <div className="ExcalidrawModal__overlay" role="dialog">
//   <div
//     className="ExcalidrawModal__modal"
//     ref={excaliDrawModelRef}
//     tabIndex={-1}
//   >
//     <div className="ExcalidrawModal__row">
//       {discardModalOpen && <ShowDiscardDialog />}
//   <div className="ExcalidrawModal__actions">
//     <button className="action-button" onClick={discard}>
//       Discard
//     </button>
//     <button className="action-button" onClick={save}>
//       Save
//     </button>
//   </div>
// </div>
//   </div>
// </div>
