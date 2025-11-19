// import axios from "axios";

// declare module "axios" {
//   export interface AxiosRequestConfig {
//     requiresAuth?: boolean;
//   }
// }

// // Admin Module httpClient.js

// const httpClient = axios.create({
//   baseURL: "", // ✅ Empty - use relative paths
//   headers: {
//     deviceType: "Web",
//   },
//   timeout: 30000,
// });
// // ...
// // ... rest of the code ...
// httpClient.interceptors.request.use(
//   (config) => {
//     // ✅ Only proceed if requiresAuth is true
//     if (config.requiresAuth) {
//       const token = localStorage.getItem("token");

//       // ✅ Add Authorization header only if token exists
//       if (token) {
//         config.headers["Authorization"] = `Bearer ${token}`;
//       } else {
//         console.warn("⚠️ No token found in localStorage. Request may be unauthorized.");
//       }
//     }

//     // ✅ Handle FormData (if uploading files)
//     if (config.data instanceof FormData) {
//       config.headers["Content-Type"] = "multipart/form-data";
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default httpClient;


import axios from "axios";
 
declare module "axios" {

  export interface AxiosRequestConfig {

    requiresAuth?: boolean;

  }

}
 
// Admin Module httpClient.js
 
const httpClient = axios.create({

  baseURL: "/",   // ✅ FIXED HERE

  headers: {

    deviceType: "Web",

  },

  timeout: 30000,

});
 
// Interceptor

httpClient.interceptors.request.use(

  (config) => {

    if (config.requiresAuth) {

      const token = localStorage.getItem("token");

      if (token) {

        config.headers["Authorization"] = `Bearer ${token}`;

      } else {

        console.warn("⚠️ No token found in localStorage. Request may be unauthorized.");

      }

    }
 
    if (config.data instanceof FormData) {

      config.headers["Content-Type"] = "multipart/form-data";

    }
 
    return config;

  },

  (error) => Promise.reject(error)

);
 
export default httpClient;

 