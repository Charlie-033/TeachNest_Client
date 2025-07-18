import axios from "axios";

const AxiosURL = axios.create({
    baseURL: 'http://localhost:5001'
})

const useAxios = () => {
    return AxiosURL
};

export default useAxios;