import React, { useState, useEffect } from 'react';
import { useCommissionStore, COLUMNS } from './store/useCommissionStore';

const PRECOS_BASE = {
  icon: { nome: 'Icon / Bust-up', valor: 50 },
  halfbody: { nome: 'Halfbody', valor: 90 },
  fullbody: { nome: 'Fullbody', valor: 140 },
  chibi: { nome: 'Chibi', valor: 70 }
};

const PRECOS_EXTRAS = {
  cenario: 60,       
  personagemExtra: 0.70 
};

export default function App() {
  const { commissions, searchTerm, setSearchTerm, addCommission, editCommission, updateCommissionStatus, deleteCommission } = useCommissionStore();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({ 
    title: '', 
    client: '', 
    status: COLUMNS.FILA, 
    deadline: '', 
    type: 'icon', 
    personagens: 1, 
    comCenario: false,
    animado: false, 
    notes: '' 
  });

  const [precoCalculado, setPrecoCalculado] = useState(0);

  useEffect(() => {
    const base = PRECOS_BASE[formData.type]?.valor || 0;
    let total = base;

    if (formData.personagens > 1) {
      total += base * PRECOS_EXTRAS.personagemExtra * (formData.personagens - 1);
    }

    if (formData.comCenario) {
      total += PRECOS_EXTRAS.cenario;
    }

    if (formData.animado) {
      total = total * 2;
    }

    setPrecoCalculado(Math.round(total));
  }, [formData.type, formData.personagens, formData.comCenario, formData.animado]);

  const handleOpenNew = () => {
    setEditingId(null);
    setFormData({ title: '', client: '', status: COLUMNS.FILA, deadline: '', type: 'icon', personagens: 1, comCenario: false, animado: false, notes: '' });
    setIsOpen(true);
  };

  const handleOpenEdit = (commission) => {
    setEditingId(commission.id);
    setFormData({
      title: commission.title,
      client: commission.client,
      status: commission.status,
      deadline: commission.deadline,
      type: commission.calcFields?.type || 'icon',
      personagens: commission.calcFields?.personagens || 1,
      comCenario: commission.calcFields?.comCenario || false,
      animado: commission.calcFields?.animado || false,
      notes: commission.notes || ''
    });
    setIsOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let tagTipo = `${PRECOS_BASE[formData.type].nome} × ${formData.personagens}`;
    if (formData.animado) tagTipo += ' (Animado)';

    const payload = { 
      title: formData.title,
      client: formData.client,
      status: formData.status || COLUMNS.FILA,
      deadline: formData.deadline,
      type: tagTipo,
      price: precoCalculado, 
      notes: formData.notes,
      calcFields: { 
        type: formData.type, 
        personagens: formData.personagens, 
        comCenario: formData.comCenario, 
        animado: formData.animado 
      }
    };

    if (editingId) {
      editCommission(editingId, payload);
    } else {
      addCommission(payload);
    }

    setIsOpen(false);
  };

  const filtered = commissions.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="brutal-header">
        <h1>MITHSD // COMMISSION CONTROL</h1>
        <div className="controls">
          <input 
            type="text" 
            placeholder="Filtrar encomendas..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            className="brutal-input"
          />
          <button onClick={handleOpenNew} className="brutal-btn btn-success">+ ADICIONAR TRABALHO</button>
        </div>
      </header>

      {isOpen && (
        <div className="modal-overlay">
          <div className="brutal-modal">
            <h2>{editingId ? 'EDITAR DETALHES' : 'NOVA ENCOMENDA'}</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Título do Projeto (ex: Icon Red)" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="brutal-input" />
              <input type="text" placeholder="Nome / @ do Cliente" required value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="brutal-input" />
              
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '4px', fontSize: '0.85rem' }}>DATA LIMITE / PRAZO:</label>
              <input type="date" required value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} className="brutal-input" />
              
              <div className="calc-section">
                <label><strong>Especificações da Arte:</strong></label>
                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="brutal-input">
                  {Object.entries(PRECOS_BASE).map(([chave, item]) => (
                    <option key={chave} value={chave}>{item.nome} (R$ {item.valor})</option>
                  ))}
                </select>

                <select value={formData.personagens} onChange={e => setFormData({...formData, personagens: parseInt(e.target.value)})} className="brutal-input">
                  <option value="1">1 Personagem</option>
                  <option value="2">2 Personagens (+70%)</option>
                  <option value="3">3 Personagens (+140%)</option>
                  <option value="4">4 Personagens (+210%)</option>
                  <option value="5">5 Personagens (+280%)</option>
                </select>

                <div style={{ marginBottom: '10px', marginTop: '10px' }}>
                  <label className="checkbox-container">
                    <input type="checkbox" checked={formData.comCenario} onChange={e => setFormData({...formData, comCenario: e.target.checked})} />
                    Fundo / Cenário Complexo (+R$ 60)
                  </label>
                </div>

                <div style={{ marginBottom: '5px' }}>
                  <label className="checkbox-container" style={{ color: '#b91c1c' }}>
                    <input type="checkbox" checked={formData.animado} onChange={e => setFormData({...formData, animado: e.target.checked})} />
                    Animação em Loop (Preço Dobra)
                  </label>
                </div>
              </div>

              <div className="total-box">
                VALOR TOTAL: R$ {precoCalculado}
              </div>

              <textarea placeholder="Referências, links ou notas adicionais..." value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="brutal-input"></textarea>
              
              <div className="form-actions">
                <button type="submit" className="brutal-btn btn-success">CONFIRMAR</button>
                <button type="button" onClick={() => setIsOpen(false)} className="brutal-btn btn-danger">VOLTAR</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <main className="brutal-grid">
        {Object.entries(COLUMNS).map(([key, value]) => (
          <div key={value} className="brutal-column">
            <h2 className="column-title">{value}</h2>
            <div className="card-list">
              {filtered.filter(c => c.status === value).map(c => (
                <div key={c.id} className="brutal-card">
                  <h3>{c.title}</h3>
                  <p><strong>Cliente:</strong> {c.client}</p>
                  <p><strong>Valor:</strong> R$ {c.price}</p>
                  <p><strong>Prazo:</strong> {c.deadline}</p>
                  {c.type && <span className="badge">{c.type}</span>}
                  {c.notes && <p className="notes">{c.notes}</p>}
                  
                  <div className="card-actions" style={{ flexWrap: 'wrap' }}>
                    {value !== COLUMNS.CONCLUIDO && (
                      <button 
                        onClick={() => updateCommissionStatus(c.id, Object.values(COLUMNS)[Object.values(COLUMNS).indexOf(value) + 1])}
                        className="brutal-btn btn-small"
                      >
                        ➔ Próxima Etapa
                      </button>
                    )}
                    <button onClick={() => handleOpenEdit(c)} className="brutal-btn btn-small" style={{ backgroundColor: '#fef08a' }}>Ajustar</button>
                    <button onClick={() => deleteCommission(c.id)} className="brutal-btn btn-danger btn-small">Deletar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}