import axiosClient from "../axiosClient";

export const createRecipe = (data) => {
    return axiosClient.post('/Recipe', data,
        {headers: {'Content-Type': 'multipart/form-data'}}
    );
}

export const getRecipes = (page) => {
    return axiosClient.get(`/Recipe?pageNumber=${page}&pageSize=5`);
}

export const deleteRecipe = (id) => {
    return axiosClient.delete(`/Recipe/${id}`);
}

export const getRecipeById = (id) => {
    return axiosClient.get(`/Recipe/${id}`);
}

export const UpdateRecipe = (id) => {
    return axiosClient.put(`/Recipe/${id}`, {headers: {'Content-Type': 'multipart/form-data'}});
}