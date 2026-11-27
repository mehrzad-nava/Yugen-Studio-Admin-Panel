import { useEffect, useRef } from "react";
import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import { parseEditorData } from "../utility/utils/parseEditorData";
import EditorjsList from "@editorjs/list";
import Quote from "@editorjs/quote";
import Table from "@editorjs/table";
import CodeTool from "@editorjs/code";
import Delimiter from "@editorjs/delimiter";
import Marker from "@editorjs/marker";
import InlineCode from "@editorjs/inline-code";
import Underline from "@editorjs/underline";

// ================= IMPORTANT, FULLY LEARN THE YT VIDEO FOR PRESENTATION =================
export const useEditorJS = ({ initialValue, onChange }) => {
  const holderRef = useRef(null);
  const initialValueRef = useRef(initialValue);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    let editor;
    let mounted = true;

    queueMicrotask(() => {
      if (!mounted) return;

      editor = new EditorJS({
        holder: holderRef.current,
        data: parseEditorData(initialValueRef.current),
        placeholder: "توضیحات را وارد کنید",
        minHeight: 320,

        tools: {
          header: {
            class: Header,
            inlineToolbar: true,
            config: {
              levels: [1, 2, 3, 4, 5, 6],
              defaultLevel: 2,
            },
          },

          list: {
            class: EditorjsList,
            inlineToolbar: true,
            config: {
              defaultStyle: "unordered",
            },
          },

          quote: {
            class: Quote,
            inlineToolbar: true,
          },

          table: {
            class: Table,
            inlineToolbar: true,
          },

          code: CodeTool,

          delimiter: Delimiter,

          marker: Marker,

          inlineCode: InlineCode,

          underline: Underline,
        },

        onChange: async (api) => {
          const data = await api.saver.save();

          if (mounted) {
            onChangeRef.current(data);
          }
        },
      });
    });

    return () => {
      mounted = false;
      editor?.isReady.then(() => editor.destroy()).catch(console.error);
    };
  }, []);

  return holderRef;
};
