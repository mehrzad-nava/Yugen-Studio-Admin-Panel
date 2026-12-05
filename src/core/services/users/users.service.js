import apiClient from "../../api/apiClient";

export const getUsers = (params) => {
  return apiClient.get("/User/UserMannage", {
    params,
  });
};

export const getUserDetails = (id) => {
  return apiClient.get(`/User/UserDetails/${id}`);
};

export const getAllCoursesReservedByUsers = () => {
  return apiClient.get("/CourseReserve");
};

export const changeUserRole = ({ enable, roleId, userId }) => {
  return apiClient.post(
    "/User/AddUserAccess",
    { roleId, userId },
    {
      params: { Enable: enable },
    },
  );
};

export const commentManagment = ({
  PageNumber,
  RowsOfPage,
  SortingCol,
  SortType,
  Query,
  Accept,
  userId,
}) => {
  return apiClient.get("/Course/CommentManagment", {
    params: {
      PageNumber,
      RowsOfPage,
      SortingCol,
      SortType,
      Query,
      Accept,
      userId,
    },
  });
};
