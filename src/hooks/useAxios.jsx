import axios from "axios";

const AxiosURL = axios.create({
    baseURL: 'https://teach-nest-server.vercel.app'
})

const useAxios = () => {
    return AxiosURL
};

export default useAxios;