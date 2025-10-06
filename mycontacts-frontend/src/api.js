import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:50001/api", // backend base URL
});

export default API;
