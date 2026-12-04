import axios from 'axios';

const Api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout:1000 * 60,
    headers:{
        "Content-Type":"application/json"
    },
    withCredentials:true,      // ab api cookies bhi send kar sakta hai
})

// Request Interceptors
Api.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem("accessToken");
        if(token){
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
)

// Response Interceptor
Api.interceptors.response.use(
    (response) =>{
        return response;
    },
     (error) => {
    console.error("API Error:", error.response?.data || error.message);

    return Promise.reject(error);
  }
)

export default Api;