import apiClient from "../../api/apiClient";

// ============== GET NEWS ===============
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

// ============== GET BLOG DETAILS ===============
export const getBlogCategories = () =>
  apiClient.get("/News/GetListNewsCategory");

// ============== BLOG COMMENTS ===============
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

// ============== CREATE AND UPDATE BLOGS ===============
const blogFormData = ({
  title,
  googleTitle,
  googleDescribe,
  miniDescribe,
  describe,
  keyword,
  isSlider,
  newsCategoryId,
  image,
}) => {
  const formData = new FormData();

  const fields = {
    Title: title,
    GoogleTitle: googleTitle,
    GoogleDescribe: googleDescribe,
    MiniDescribe: miniDescribe,
    Describe: describe,
    Keyword: keyword,
    IsSlider: isSlider,
    NewsCatregoryId: newsCategoryId,
    Image: image,
  };

  Object.entries(fields).forEach(([key, value]) => {
    if (value != null) {
      formData.append(key, value);
    }
  });

  return formData;
};

export const createBlog = (data) => {
  const formData = blogFormData(data);

  return apiClient.post("/News/CreateNews", formData);
};

export const updateBlog = ({
  id,
  slideNumber,
  currentImageAddress,
  currentImageAddressTumb,
  active,
  ...data
}) => {
  const formData = blogFormData(data);

  const fields = {
    Id: id,
    SlideNumber: slideNumber,
    CurrentImageAddress: currentImageAddress,
    CurrentImageAddressTumb: currentImageAddressTumb,
    Active: active,
  };

  Object.entries(fields).forEach(([key, value]) => {
    if (value != null) {
      formData.append(key, value);
    }
  });

  return apiClient.put("/News/UpdateNews", formData);
};

export const activeDeactiveBlog = ({ id, active }) => {
  const formData = new FormData();

  formData.append("Id", id);
  formData.append("Active", active);

  return apiClient.put("/News/ActiveDeactiveNews", formData);
};
