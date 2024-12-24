/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */
import { EditorThemeClasses } from "lexical";
import "./styles.css";
import { cn } from "@/src/utilities/cn";

const theme: EditorThemeClasses = {
  code: cn(
    "editor-code block bg-neutral-900 dark:bg-neutral-600 p-2 m-0 my-2 overflow-x-auto relative",
  ),
  heading: {
    h1: cn("text-4xl"),
    h2: cn("text-3xl"),
    h3: cn("text-2xl"),
    h4: cn("text-xl"),
    h5: cn("text-lg"),
    h6: cn("text-md"),
  },
  image: "editor-image",
  link: "editor-link",
  list: {
    listitem: cn("ml-8 my-2"),
    nested: {
      listitem: cn("list-none"),
    },
    ol: cn("list-decimal"),
    ulDepth: [
      cn("list-disc"),
      cn("list-circle"),
      cn("list-disc"),
      cn("list-circle"),
      cn("list-disc"),
      cn("list-circle"),
      cn("list-disc"),
      cn("list-circle"),
      cn("list-disc"),
      cn("list-circle"),
    ],
  },
  paragraph: cn("mb-2 relative"),
  placeholder: "editor-placeholder",
  quote: "editor-quote",
  text: {
    bold: cn("font-bold"),
    code: cn("editor-code"),
    hashtag: "editor-text-hashtag",
    italic: cn("italic"),
    overflowed: "editor-text-overflowed",
    strikethrough: cn("line-through"),
    underline: cn("underline"),
  },
};

export default theme;
