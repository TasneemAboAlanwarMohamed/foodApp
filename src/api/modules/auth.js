import axiosClient from "../axiosClient"

export const login = (data) => {
    return axiosClient.post("/Users/Login", data);
}

export const Register = (data) => {
    return axiosClient.post('/Users/Register', data,
        {headers: {'Content-Type': 'multipart/form-data'}}
    );
}

export const ForgotPassword = (data) => {
    return axiosClient.post('/Users/Reset/Request', data);
}

export const ResetPassword = (data) => {
    return axiosClient.post('/Users/Reset', data);
}

export const verifyUserAccount = (data) => {
    return axiosClient.put('/Users/verify', data);
}

export const ChangeUserPassword = (data) => {
    return axiosClient.put('/Users/ChangePassword', data);
}


