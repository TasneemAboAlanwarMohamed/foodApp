import axiosClient from "../axiosClient";

export const createCategory =  (data) => {
    return axiosClient.post('/Category',data);
}

export const getCategory =  (page) => {
    return axiosClient.get(`/Category?pageNumber=${page}&pageSize=5`);
}

// export const getCategoryById =  (id) => {
//     return axiosClient.get(`/Category/${id}`);
// }

// export const updateCategory =  (id, data) => {
//     return axiosClient.put(`/Category/${id}`, data);
// }

export const deleteCategoryById = (id) => {
    return axiosClient.delete(`/Category/${id}`);
}