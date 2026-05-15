import axios from "axios";

const API = axios.create({
  baseURL:
    "https://task-manager-lukb.onrender.com/api",
});

export default API;