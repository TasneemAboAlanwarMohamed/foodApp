import axiosClient from "../axiosClient";

export const GetFavorites = (params) => {
  return axiosClient.get("/userRecipe",{params});
};

export const DeleteFavorite = (id) => {
  return axiosClient.delete(`/userRecipe/${id}`);
};

export const CreateFavorite = (data) => {
  return axiosClient.post("/userRecipe", data);
};