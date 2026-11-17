export const getPageItems = ({ list, pageNumber, rowsOfPage }) => {
  return list?.slice((pageNumber - 1) * rowsOfPage, rowsOfPage * pageNumber) ?? [];
};
