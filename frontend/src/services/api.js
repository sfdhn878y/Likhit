import axios from "axios";

const API = axios.create({
  baseURL:  "http://127.0.0.1:5000"   // change to your backend URL
});

export default API;
