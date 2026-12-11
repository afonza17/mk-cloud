import axios from "axios";

const api = axios.create({
    baseURL: "https://mk-cloud-production-f4df9b09.up.railway.app"
});

export default api;
