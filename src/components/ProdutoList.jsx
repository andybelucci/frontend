import './ProdutoList.css'

function ProdutoList({ produtos, loading, onEdit, onDelete }) {
    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner" />
                <p>Carregando produtos...</p>
            </div>
        )
    }

    if (produtos.length === 0) {
        return (
            <div className="empty-state">
                <span className="empty-icon">📦</span>
                <h3>Nenhum produto encontrado</h3>
                <p>Clique em &quot;Novo Produto&quot; para adicionar o primeiro produto.</p>
            </div>
        )
    }

    const formatCurrency = (value) =>
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

    const formatDate = (dateStr) =>
        new Date(dateStr).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })

    return (
        <div className="table-container">
            <table className="produto-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Categoria</th>
                        <th>Preço</th>
                        <th>Estoque</th>
                        <th>Atualizado em</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {produtos.map((p) => (
                        <tr key={p.id}>
                            <td className="id-cell">#{p.id}</td>
                            <td>
                                <div className="produto-nome">{p.nome}</div>
                                {p.descricao && (
                                    <div className="produto-descricao">{p.descricao}</div>
                                )}
                            </td>
                            <td>
                                {p.categoria ? (
                                    <span className="badge">{p.categoria}</span>
                                ) : (
                                    <span className="no-data">—</span>
                                )}
                            </td>
                            <td className="price-cell">{formatCurrency(p.preco)}</td>
                            <td>
                                <span
                                    className={`estoque-badge ${p.estoque === 0
                                            ? 'out-of-stock'
                                            : p.estoque < 5
                                                ? 'low-stock'
                                                : ''
                                        }`}
                                >
                                    {p.estoque}
                                </span>
                            </td>
                            <td className="date-cell">
                                {p.atualizadoEm ? formatDate(p.atualizadoEm) : '—'}
                            </td>
                            <td className="actions-cell">
                                <button
                                    className="btn btn-sm btn-secondary"
                                    onClick={() => onEdit(p)}
                                    title="Editar produto"
                                >
                                    ✏️
                                </button>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => onDelete(p.id)}
                                    title="Excluir produto"
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="table-footer">
                {produtos.length} produto{produtos.length !== 1 ? 's' : ''} encontrado
                {produtos.length !== 1 ? 's' : ''}
            </div>
        </div>
    )
}

export default ProdutoList
