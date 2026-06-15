import { useState } from 'react'
import './ProdutoModal.css'

const CATEGORIAS = [
    'Eletrônicos',
    'Roupas',
    'Alimentos',
    'Livros',
    'Casa & Jardim',
    'Esportes',
    'Outro',
]

function ProdutoModal({ produto, onClose, onSubmit }) {
    const [form, setForm] = useState({
        nome: produto?.nome || '',
        descricao: produto?.descricao || '',
        preco: produto?.preco || '',
        categoria: produto?.categoria || '',
        estoque: produto?.estoque ?? 0,
    })
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }))
        }
    }

    const validate = () => {
        const errs = {}
        if (!form.nome.trim()) {
            errs.nome = 'Nome é obrigatório'
        } else if (form.nome.trim().length < 2) {
            errs.nome = 'Nome deve ter pelo menos 2 caracteres'
        }
        if (!form.preco && form.preco !== 0) {
            errs.preco = 'Preço é obrigatório'
        } else if (isNaN(form.preco) || Number(form.preco) <= 0) {
            errs.preco = 'Preço deve ser maior que zero'
        }
        if (form.estoque !== '' && (isNaN(form.estoque) || Number(form.estoque) < 0)) {
            errs.estoque = 'Estoque não pode ser negativo'
        }
        return errs
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length > 0) {
            setErrors(errs)
            return
        }
        setSubmitting(true)
        try {
            await onSubmit({
                nome: form.nome.trim(),
                descricao: form.descricao.trim() || null,
                preco: Number(form.preco),
                categoria: form.categoria || null,
                estoque: Number(form.estoque) || 0,
            })
        } catch (err) {
            setErrors({ global: err.message })
        } finally {
            setSubmitting(false)
        }
    }

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) onClose()
    }

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal" role="dialog" aria-modal="true">
                <div className="modal-header">
                    <h2>{produto ? 'Editar Produto' : 'Novo Produto'}</h2>
                    <button className="modal-close" onClick={onClose} aria-label="Fechar">
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-body" noValidate>
                    {errors.global && (
                        <div className="alert alert-error">{errors.global}</div>
                    )}

                    <div className="form-group">
                        <label htmlFor="nome">Nome *</label>
                        <input
                            id="nome"
                            name="nome"
                            type="text"
                            value={form.nome}
                            onChange={handleChange}
                            placeholder="Ex: Notebook Dell XPS 15"
                            className={errors.nome ? 'input-error' : ''}
                            autoFocus
                        />
                        {errors.nome && <span className="error-msg">{errors.nome}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="descricao">Descrição</label>
                        <textarea
                            id="descricao"
                            name="descricao"
                            value={form.descricao}
                            onChange={handleChange}
                            placeholder="Descrição detalhada do produto"
                            rows={3}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="preco">Preço (R$) *</label>
                            <input
                                id="preco"
                                name="preco"
                                type="number"
                                step="0.01"
                                min="0.01"
                                value={form.preco}
                                onChange={handleChange}
                                placeholder="0,00"
                                className={errors.preco ? 'input-error' : ''}
                            />
                            {errors.preco && <span className="error-msg">{errors.preco}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="estoque">Estoque</label>
                            <input
                                id="estoque"
                                name="estoque"
                                type="number"
                                min="0"
                                step="1"
                                value={form.estoque}
                                onChange={handleChange}
                                placeholder="0"
                                className={errors.estoque ? 'input-error' : ''}
                            />
                            {errors.estoque && (
                                <span className="error-msg">{errors.estoque}</span>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="categoria">Categoria</label>
                        <select
                            id="categoria"
                            name="categoria"
                            value={form.categoria}
                            onChange={handleChange}
                        >
                            <option value="">Selecione uma categoria</option>
                            {CATEGORIAS.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={submitting}
                        >
                            {submitting
                                ? 'Salvando...'
                                : produto
                                    ? 'Salvar Alterações'
                                    : 'Criar Produto'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ProdutoModal
