import { useCallback, useEffect, useState } from 'react'
import './App.css'
import ProdutoList from './components/ProdutoList'
import ProdutoModal from './components/ProdutoModal'
import Toast from './components/Toast'
import { createProduto, deleteProduto, getProdutos, updateProduto } from './services/api'

function App() {
    const [produtos, setProdutos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [modalOpen, setModalOpen] = useState(false)
    const [selectedProduto, setSelectedProduto] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [toast, setToast] = useState(null)

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
        setTimeout(() => setToast(null), 3500)
    }

    const fetchProdutos = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await getProdutos(searchTerm || undefined)
            setProdutos(data)
        } catch {
            setError('Erro ao carregar produtos. Verifique se o servidor está rodando na porta 8080.')
        } finally {
            setLoading(false)
        }
    }, [searchTerm])

    useEffect(() => {
        const timer = setTimeout(fetchProdutos, 300)
        return () => clearTimeout(timer)
    }, [fetchProdutos])

    const handleCreate = () => {
        setSelectedProduto(null)
        setModalOpen(true)
    }

    const handleEdit = (produto) => {
        setSelectedProduto(produto)
        setModalOpen(true)
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Tem certeza que deseja excluir este produto?')) return
        try {
            await deleteProduto(id)
            showToast('Produto excluído com sucesso!')
            fetchProdutos()
        } catch {
            showToast('Erro ao excluir produto.', 'error')
        }
    }

    const handleSubmit = async (data) => {
        try {
            if (selectedProduto) {
                await updateProduto(selectedProduto.id, data)
                showToast('Produto atualizado com sucesso!')
            } else {
                await createProduto(data)
                showToast('Produto criado com sucesso!')
            }
            setModalOpen(false)
            fetchProdutos()
        } catch (err) {
            const errosMap = err.response?.data?.erros
            const msg = errosMap
                ? Object.values(errosMap).join(', ')
                : err.response?.data?.erro || 'Erro ao salvar produto.'
            throw new Error(msg)
        }
    }

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-content">
                    <h1>🛍️ Gerenciador de Produtos</h1>
                    <p>Gerencie seu catálogo de produtos com facilidade</p>
                </div>
            </header>

            <main className="app-main">
                <div className="toolbar">
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Buscar produto por nome..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                    <button className="btn btn-primary" onClick={handleCreate}>
                        + Novo Produto
                    </button>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <ProdutoList
                    produtos={produtos}
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </main>

            {modalOpen && (
                <ProdutoModal
                    produto={selectedProduto}
                    onClose={() => setModalOpen(false)}
                    onSubmit={handleSubmit}
                />
            )}

            {toast && <Toast message={toast.message} type={toast.type} />}
        </div>
    )
}

export default App
