import axios from "axios";
import router from "@/router";
import { ElMessage } from "element-plus";

//创建axios实例对象
const request = axios.create({
  baseURL: "/api",
  timeout: 5000,
});

//axios的请求 request拦截器,获取localStorage中的token,在请求头中设置
request.interceptors.request.use(
  (config) => {
    //成功回调
    const token = JSON.parse(localStorage.getItem("token"));
    if (token && token.token) {
      config.headers.token = token.token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

//axios的响应 response拦截器
request.interceptors.response.use(
  (response) => {
    //成功回调
    return response.data;
  },
  (error) => {
    //错误回调
    if (error.response.status === 401) {
      //提示信息
      ElMessage.error("登录信息已过期,请重新登录");
      //跳转到登录页面
      router.push("/login");
    }
    return Promise.reject(error);
  }
);

export default request;
