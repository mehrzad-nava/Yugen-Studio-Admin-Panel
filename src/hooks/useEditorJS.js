import { useEffect, useRef } from "react";
import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import { parseEditorData } from "../utility/utils/parseEditorData";

// ================= IMPORTANT =================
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
              levels: [2, 3, 4],
              defaultLevel: 2,
            },
          },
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
      editor?.isReady
        .then(() => editor.destroy())
        .catch(console.error);
    };
  }, []);

  return holderRef;
};