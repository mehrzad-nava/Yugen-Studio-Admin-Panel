export const parseEditorData = (value) => {
  if (!value) return { blocks: [], version: "2.31.7" };

  try {
    const data = JSON.parse(value);

    if (Array.isArray(data?.blocks)) {
      return {
        ...data,
        version: data.version ?? "2.31.7",
      };
    }
  } catch {}

  return {
    version: "2.31.7",
    blocks: [
      {
        type: "paragraph",
        data: { text: value },
      },
    ],
  };
};
