import axios from "axios";

const api = axios.create( {
    baseURL: 'https://api.themoviedb.org/3/',
    params: {
        api_key: '76631a423c2f9dc4111e911009369e30',
        language: 'pt-BR',
        page: 1
    }
})
export default api


































// import axios from "axios";

// const api = axios.create({
//     baseURL: 'https://api.themoviedb.org/3/',
//     params: {
//         api_key: '76631a423c2f9dc4111e911009369e30',
//         language: 'pt-BR',
//         page: 1
//     }
// })

// export default api