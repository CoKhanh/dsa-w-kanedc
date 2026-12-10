"use client";

import { useEffect, useState } from "react";
import Editor, {
  type BeforeMount,
  type EditorProps,
  type OnMount,
} from "@monaco-editor/react";
import type { editor } from "monaco-editor";

const NEON_THEME = "neon";

/** Neon palette as a Monaco theme (Monaco only accepts hex colors). */
const defineNeonTheme: BeforeMount = (monaco) => {
  monaco.editor.defineTheme(NEON_THEME, {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "", foreground: "D1D5DB" },
      { token: "keyword", foreground: "EC7BF5" },
      { token: "number", foreground: "FACC15" },
      { token: "string", foreground: "4ADE80" },
      { token: "type", foreground: "4ADE80" },
      { token: "comment", foreground: "5C6360", fontStyle: "italic" },
      { token: "delimiter", foreground: "8A918D" },
    ],
    colors: {
      "editor.background": "#0A0C0B",
      "editor.foreground": "#D1D5DB",
      "editorLineNumber.foreground": "#3A403D",
      "editorLineNumber.activeForeground": "#5C6360",
      "editorCursor.foreground": "#4ADE80",
      "editor.selectionBackground": "#4ADE8033",
      "editor.inactiveSelectionBackground": "#4ADE801A",
      "editorIndentGuide.background1": "#1C201E",
      // Brackets read as plain text, as in the design.
      "editorBracketHighlight.foreground1": "#D1D5DB",
      "editorBracketHighlight.foreground2": "#D1D5DB",
      "editorBracketHighlight.foreground3": "#D1D5DB",
      "editorBracketHighlight.foreground4": "#D1D5DB",
      "editorBracketHighlight.foreground5": "#D1D5DB",
      "editorBracketHighlight.foreground6": "#D1D5DB",
      "editorBracketMatch.background": "#4ADE801A",
      "editorBracketMatch.border": "#4ADE8066",
      "editorWidget.background": "#181B1A",
      "editorWidget.border": "#222624",
      "scrollbarSlider.background": "#2C322F80",
      "scrollbarSlider.hoverBackground": "#3A403D",
      "scrollbarSlider.activeBackground": "#4B524E",
    },
  });
};

const DEFAULT_OPTIONS: editor.IStandaloneEditorConstructionOptions = {
  automaticLayout: true,
  fontFamily: "var(--font-jetbrains-mono), monospace",
  fontSize: 13,
  lineHeight: 21,
  tabSize: 2,
  padding: { top: 16, bottom: 16 },
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  renderLineHighlight: "none",
  overviewRulerLanes: 0,
  overviewRulerBorder: false,
  hideCursorInOverviewRuler: true,
  folding: false,
  glyphMargin: false,
  lineNumbersMinChars: 3,
  lineDecorationsWidth: 16,
  bracketPairColorization: { enabled: false },
  guides: { indentation: false, bracketPairs: false },
  fixedOverflowWidgets: true,
  scrollbar: {
    useShadows: false,
    verticalScrollbarSize: 8,
    horizontalScrollbarSize: 8,
  },
};

export interface CodeEditorProps extends Omit<
  EditorProps,
  "theme" | "beforeMount"
> {
  /** 1-based line to mark as the failing line; `null` clears it. */
  errorLine?: number | null;
}

/**
 * `@monaco-editor/react` `Editor` in the Neon theme. Each `path` is its own
 * model (see the library's multi-model guide), so code typed in one language
 * is kept when switching to another and back.
 */
export default function CodeEditor({
  errorLine = null,
  options,
  onMount,
  ...props
}: CodeEditorProps) {
  const [editorInstance, setEditorInstance] =
    useState<editor.IStandaloneCodeEditor | null>(null);

  const handleMount: OnMount = (mountedEditor, monaco) => {
    setEditorInstance(mountedEditor);
    onMount?.(mountedEditor, monaco);
  };

  // Highlights the whole failing line, including its line number.
  useEffect(() => {
    if (!editorInstance || errorLine === null) return;

    const decorations = editorInstance.createDecorationsCollection([
      {
        range: {
          startLineNumber: errorLine,
          startColumn: 1,
          endLineNumber: errorLine,
          endColumn: 1,
        },
        options: {
          isWholeLine: true,
          className: "code-editor-error-line",
          marginClassName: "code-editor-error-margin",
        },
      },
    ]);
    editorInstance.revealLineInCenterIfOutsideViewport(errorLine);

    return () => decorations.clear();
  }, [editorInstance, errorLine]);

  return (
    <Editor
      theme={NEON_THEME}
      beforeMount={defineNeonTheme}
      onMount={handleMount}
      options={{ ...DEFAULT_OPTIONS, ...options }}
      {...props}
    />
  );
}
