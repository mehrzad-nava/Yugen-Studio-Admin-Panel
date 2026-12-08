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

export const updateUser = ({ user, values }) =>
  apiClient.put("/User/UpdateUser", {
    id: user.id,
    insertDate: user.insertDate,
    fName: values.firstName,
    lName: values.lastName,
    userName: values.username,
    active: values.status,
    gmail: values.gmail,
    phoneNumber: values.phoneNumber,
    nationalCode: values.nationalCode,
    birthDay: values.birthDay || null,
    userAbout: values.userAbout,
    gender: values.gender,
    telegramLink: values.telegramLink,
    linkdinProfile: values.linkdinProfile,
    homeAdderess: values.homeAdderess,
    recoveryEmail: values.recoveryEmail,
  });

export const sendNotification = (data) =>
  apiClient.post("/v2/notification/alert/add", data);
