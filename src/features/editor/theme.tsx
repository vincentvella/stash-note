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
    "editor-code",
    "block bg-neutral-900 p-2 pt-6 pl-8 m-0 my-2 overflow-x-auto relative font-code",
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
  codeHighlight: {
    atrule: cn("color-sky-700"),
    attr: cn("color-sky-700"),
    boolean: cn("color-pink-800"),
    builtin: cn("color-lime-600"),
    cdata: cn("color-slate-500"),
    char: cn("color-lime-600"),
    class: cn("color-rose-500"),
    "class-name": cn("color-rose-500"),
    comment: cn("color-slate-500"),
    constant: cn("color-pink-800"),
    deleted: cn("color-pink-800"),
    doctype: cn("color-slate-500"),
    entity: cn("color-yellow-700"),
    function: cn("color-rose-500"),
    important: cn("color-amber-500"),
    inserted: cn("color-lime-600"),
    keyword: cn("color-sky-700"),
    namespace: cn("color-amber-500"),
    number: cn("color-pink-800"),
    operator: cn("color-yellow-700"),
    prolog: cn("color-slate-500"),
    property: cn("color-pink-800"),
    punctuation: cn("color-neutral-400"),
    regex: cn("color-amber-500"),
    selector: cn("color-lime-600"),
    string: cn("color-lime-600"),
    symbol: cn("color-pink-800"),
    tag: cn("color-pink-800"),
    url: cn("color-yellow-700"),
    variable: cn("color-amber-500"),
  },
};

export default theme;
