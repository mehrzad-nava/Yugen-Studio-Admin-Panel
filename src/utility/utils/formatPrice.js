export const formatPrice = (price) => {
  const units = [
    { value: 1e15, label: "هزار همت" },
    { value: 1e12, label: "همت" },
    { value: 1e9, label: "میلیارد" },
    { value: 1e6, label: "میلیون" },
    { value: 1e3, label: "هزار" },
  ];

  const unit = units.find((unit) => price >= unit.value);

  if (!unit) return `${price} تومان`;

  const formatted = (price / unit.value).toLocaleString("en-US", {
    maximumFractionDigits: 1,
    useGrouping: false,
  });
  
  return `${formatted} ${unit.label} تومان`;
};
