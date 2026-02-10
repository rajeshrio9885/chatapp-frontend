export const HOST = import.meta.env.VITE_SERVER_URL;

const apiEndPoints = {
  SIGNUP_ROUTE: "/api/auth/signin",
  LOGIN_ROUTE: "/api/auth/login",
  GET_USER_INFO_ROUTE: "/api/auth/getuserInfo",
  UPDATE_PROFILE: "/api/auth/update-profile",
  LOG_OUT : "/api/auth/logout",
  SEARCH_CONTACTS : "/api/contact/get-contact"
};

export const getApiEndPoint = (endPoint) => {
  return `${apiEndPoints[endPoint]}`;
};
