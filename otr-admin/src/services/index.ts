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

 

);
 
export default httpClient;

 
