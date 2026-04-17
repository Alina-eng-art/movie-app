import axios from "axios";

const API_KEY = "2c921f36126a4537ad058e0eb309ef70";

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: API_KEY,
    language: "ru-RU"
  }
});

/* 🔥 ВОТ ЭТОГО НЕ ХВАТАЛО */
export const getPopular = async () => {
  const res = await api.get("/movie/popular");
  return res.data.results;
};
