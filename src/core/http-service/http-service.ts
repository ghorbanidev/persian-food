import { API_URL } from "@/configs/global";
import { ApiError } from "@/types/http-errors.interface";
import axios, { AxiosRequestConfig, AxiosRequestHeaders, AxiosResponse } from "axios";
import { ErrorHandler, networkErrorStrategy, } from "./http-error-strategies";


const httpService = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
})


httpService.interceptors.response.use(
    (response) => {
        // Handle successful responses
        return response;
    },
    (error) => {
        // Handle errors
        if (error?.response) {
            // The request was made and the server responded with a status code
            const statusCode = error.response?.status

            if (statusCode >= 400) {
                const errorData: ApiError = error.response?.data
                ErrorHandler[statusCode](errorData);
            } else {
                // Handle other status codes if needed
                networkErrorStrategy()
            }
        }
    }
);


async function apiBase<T>(
    url: string,
    options?: AxiosRequestConfig
): Promise<AxiosResponse<T>> {
    const response: AxiosResponse = await httpService(url, options)
    return response
}


async function readData<T>(
    url: string,
    header?: AxiosRequestHeaders
): Promise<AxiosResponse<T>> {
    const options: AxiosRequestConfig = {
        headers: header,
        method: "GET"
    }
    return await apiBase<T>(url, options)
}


async function createData<TModel, TResult>(
    url: string,
    data: TModel,
    header?: AxiosRequestHeaders
): Promise<AxiosResponse<TResult>> {
    const options: AxiosRequestConfig = {
        headers: header,
        method: "POST",
        data: JSON.stringify(data)
    }
    return await apiBase<TResult>(url, options)
}


async function updateData<TModel, TResult>(
    url: string,
    data: TModel,
    header?: AxiosRequestHeaders
): Promise<AxiosResponse<TResult>> {
    const options: AxiosRequestConfig = {
        headers: header,
        method: "PUT",
        data: JSON.stringify(data)
    }
    return await apiBase<TResult>(url, options)
}


async function deleteData(
    url: string,
    header?: AxiosRequestHeaders
): Promise<AxiosResponse<void>> {
    const options: AxiosRequestConfig = {
        headers: header,
        method: "DELETE"
    }
    return await apiBase(url, options)
}


export {
    readData,
    createData,
    updateData,
    deleteData
}