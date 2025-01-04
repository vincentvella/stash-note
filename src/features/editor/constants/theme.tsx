/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */
import { EditorThemeClasses } from "lexical";
import "../styles.css";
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
    atrule: cn("text-teal-300"), // Monokai uses a cool teal-like color for things like @rules
    attr: cn("text-teal-300"), // Similar color for attributes
    boolean: cn("text-orange-400"), // Monokai's boolean values are often a bright orange
    builtin: cn("text-lime-400"), // Builtin functions or objects are light greenish-yellow
    cdata: cn("text-gray-500"), // CDATA is a muted gray tone
    char: cn("text-lime-400"), // Char values are light greenish-yellow like builtins
    class: cn("text-pink-400"), // Classes are typically a soft pink in Monokai
    "class-name": cn("text-pink-400"), // Class names also in pink
    comment: cn("text-gray-600"), // Comments are gray with a hint of greenish tone
    constant: cn("text-orange-400"), // Constants are usually orange in Monokai
    deleted: cn("text-red-400"), // Deleted code is typically red
    doctype: cn("text-gray-500"), // Doctype is often a muted gray
    entity: cn("text-yellow-400"), // Entities are yellow in Monokai
    function: cn("text-cyan-400"), // Functions are often a cyan-like color
    important: cn("text-yellow-300"), // Important often takes a yellowish tint
    inserted: cn("text-lime-400"), // Inserted code is light greenish-yellow
    keyword: cn("text-pink-400"), // Keywords are typically pink in Monokai
    namespace: cn("text-yellow-300"), // Namespaces are generally light yellow
    number: cn("text-orange-400"), // Numbers are often bright orange in Monokai
    operator: cn("text-yellow-400"), // Operators get a yellowish tone
    prolog: cn("text-gray-500"), // Prolog often uses a neutral gray tone
    property: cn("text-orange-400"), // Properties are typically orange
    punctuation: cn("text-gray-400"), // Punctuation gets a neutral light gray
    regex: cn("text-yellow-300"), // Regex is often yellow or golden
    selector: cn("text-lime-400"), // CSS selectors are a light lime
    string: cn("text-green-400"), // Strings are greenish in Monokai
    symbol: cn("text-orange-400"), // Symbols often match constants or numbers (orange)
    tag: cn("text-pink-400"), // Tags are typically a soft pink
    url: cn("text-yellow-400"), // URLs are a yellow tone
    variable: cn("text-cyan-400"), // Variables are often cyan or light blue
  },
};

export default theme;
