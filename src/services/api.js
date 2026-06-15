import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
})

api.interceptors.request.use((config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`)
    return config
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('[API Error]', error.response?.status, error.response?.data)
        return Promise.reject(error)
    },
)

export const getProdutos = (nome) =>
    api.get('/produtos', { params: nome ? { nome } : {} }).then((r) => r.data)

export const getProdutoById = (id) =>
    api.get(`/produtos/${id}`).then((r) => r.data)

export const createProduto = (data) =>
    api.post('/produtos', data).then((r) => r.data)

export const updateProduto = (id, data) =>
    api.put(`/produtos/${id}`, data).then((r) => r.data)

export const deleteProduto = (id) =>
    api.delete(`/produtos/${id}`)
