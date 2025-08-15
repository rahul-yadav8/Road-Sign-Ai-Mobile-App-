import axios from "axios";

const _nonAuthHttp = axios.create({
  baseURL: process.env.EXPO_PUBLIC_MAIN_API_URL,
});

_nonAuthHttp.interceptors.request.use(
  (config) => {
    // You can set any custom headers here if needed
    config.headers["X-Frontend-Domain"] = "https://vistaai-dev.dtskill.com";

    return config;
  },
  (error) => Promise.reject(error)
);

export default _nonAuthHttp;
