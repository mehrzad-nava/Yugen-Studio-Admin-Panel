import apiClient from "../../api/apiClient";

export const getAdminNewsList = () => {
  return apiClient.get("/News/AdminNewsFilterList", {
    params: {
      PageNumber: 1,
      RowsOfPage: 1000,
    },
  });
};

export const getBlogById = (id) => {
  return apiClient.get(`/News/${id}`);
};
