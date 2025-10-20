import axios from 'axios';

const axiosInstance = axios.create({
    baseURL:"https://nest-api-public.ixe-agent.io.vn/api/v1/",
    headers:{
        "Content-Type":"application/json",
        Authorization:
        "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjIsInJvbGUiOiJLaMOhY2ggaMOgbmciLCJzdGF0dXMiOiJBQ1RJVkUiLCJkZXZpY2VJZCI6IjFmMDI1ZTk0LTM0YTAtNmVlMC05ZWE4LTMwYmIyMDQyMzJjZiIsImlhdCI6MTc2MDkyMjQ3NCwiZXhwIjoxNzYwOTI0Mjc0fQ.vpZPXZ64-k5wBKx5cWGRk-7PoW95uh_Q8bME5I0LeiA",
    }
});

axiosInstance.interceptors.request.use(
    (config)=>{
        const accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjIsInJvbGUiOiJLaMOhY2ggaMOgbmciLCJzdGF0dXMiOiJBQ1RJVkUiLCJkZXZpY2VJZCI6IjFmMDI1ZTk0LTM0YTAtNmVlMC05ZWE4LTMwYmIyMDQyMzJjZiIsImlhdCI6MTc2MDkyMjQ3NCwiZXhwIjoxNzYwOTI0Mjc0fQ.vpZPXZ64-k5wBKx5cWGRk-7PoW95uh_Q8bME5I0LeiA";
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    }
)

export default axiosInstance;