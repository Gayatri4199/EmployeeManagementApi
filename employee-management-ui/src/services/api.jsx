import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7243/api", // change port if needed
});

export default api;
