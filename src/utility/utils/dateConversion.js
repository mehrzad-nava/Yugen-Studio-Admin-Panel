export const dateConversion = (date, format = "numeric", lng = "fa-IR") => {
  const newDate = new Date(date);
  const options = {
    year: "numeric",
    month: format === "long" ? "long" : "numeric",
    day: "numeric",
  };
  return newDate.toLocaleDateString(lng, options);
};
