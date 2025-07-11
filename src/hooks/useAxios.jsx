import axios from "axios";

const Axios = axios.create({
    baseURL: 'http://localhost:5001'
})

const useAxios = () => {
    return Axios
};

export default useAxios;