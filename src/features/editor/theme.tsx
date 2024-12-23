/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */
import { EditorThemeClasses } from "lexical";
import "./styles.css";

const theme: EditorThemeClasses = {
  code: "editor-code",
  heading: {
    h1: "text-4xl",
    h2: "text-3xl",
    h3: "text-2xl",
    h4: "text-xl",
    h5: "text-lg",
    h6: "text-md",
  },
  image: "editor-image",
  link: "editor-link",
  list: {
    listitem: "ml-8 my-2",
    nested: {
      listitem: "list-none",
    },
    ol: "list-decimal",
    ulDepth: [
      "list-disc",
      "list-circle",
      "list-disc",
      "list-circle",
      "list-disc",
      "list-circle",
      "list-disc",
      "list-circle",
      "list-disc",
      "list-circle",
    ],
  },
  ltr: "ltr",
  paragraph: "editor-paragraph",
  placeholder: "editor-placeholder",
  quote: "editor-quote",
  rtl: "rtl",
  text: {
    bold: "editor-text-bold",
    code: "editor-text-code",
    hashtag: "editor-text-hashtag",
    italic: "editor-text-italic",
    overflowed: "editor-text-overflowed",
    strikethrough: "editor-text-strikethrough",
    underline: "editor-text-underline",
    underlineStrikethrough: "editor-text-underlineStrikethrough",
  },
};

export default theme;
