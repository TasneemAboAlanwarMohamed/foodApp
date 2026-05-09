import axiosClient from "../axiosClient";

export const getFavs = () => {
    return axiosClient.get('/userRecipe');
}

export const createFavs = (data) => {
    return axiosClient.post('/userRecipe', data);
}

export const deleteFav = (id) => {
    return axiosClient.delete(`/userRecipe/${id}`);
}