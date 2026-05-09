import axios from "axios";

const axiosClient = axios.create({
    baseURL: 'https://upskilling-egypt.com:3006/api/v1',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
    // withCredentials: true
})

// interceptors to add token to headers :

axiosClient.interceptors.request.use((config) => {
       const token = localStorage.getItem('token');

       if(token){
        config.headers['Authorization'] = `Bearer ${token}`;
       }
       return config;
}, (error) => {
    return Promise.reject(error);
} );


// interceptors to handle response errors : 

axiosClient.interceptors.response.use((response) => {

    return response;       //success response
}, (error) => {
    if(error.response){
        if(error.response.status === 401){
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
    }
    return Promise.reject(error);
} )

export default axiosClient;