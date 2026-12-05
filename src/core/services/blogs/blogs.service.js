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

export const getAdminBlogComments = (blogId) => {
  return apiClient.get("/News/GetAdminNewsComments", {
    params: { NewsId: blogId },
  });
};

export const updateBlogComment = (data) => {
  return apiClient.put("/News/UpdateNewsComment", data);
};

export const getAllBlogCategories = () =>
  apiClient.get("/News/GetListNewsCategory");

export const createBlogCategory = (data) =>
  apiClient.post("/News/CreateNewsCategory", data);

export const updateBlogCategory = (data) =>
  apiClient.put("/News/UpdateNewsCategory", data);
