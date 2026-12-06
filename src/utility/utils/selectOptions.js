export const formFieldOptions = (data, itemKey, itemId = "id") =>
  data?.map((item) => ({
    value: item[itemId],
    label: item[itemKey],
  })) ?? [];

export const getOptionLabel = (options = [], value) =>
  options.find((option) => option.value === value)?.label ?? "—";
