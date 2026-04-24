// import axios from "axios";
// import GlobalKeys from "./global-keys";

// const isDevelopment = import.meta.env.MODE === "development";

// const apiBaseUrl = isDevelopment
//   ? import.meta.env.VITE_API_URL_DEV
//   : import.meta.env.VITE_API_URL_PRO;

// export const httpAPI = axios.create({
//   baseURL: apiBaseUrl,
// });

// httpAPI.interceptors.request.use(
//   (config) => {
//     const authToken = localStorage.getItem(GlobalKeys.TOKEN_KEY);
//     if (authToken) {
//       config.headers.Authorization = `Bearer ${authToken}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error),
// );

// export default apiBaseUrl;



import axios from "axios";
import GlobalKeys from "./global-keys";

const apiBaseUrl = import.meta.env.VITE_API_URL;

export const httpAPI = axios.create({
  baseURL: apiBaseUrl,
});

httpAPI.interceptors.request.use(
  (config) => {
    const authToken = localStorage.getItem(GlobalKeys.TOKEN_KEY);
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default apiBaseUrl;