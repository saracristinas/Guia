import React, { useState, useEffect } from 'react';
import { Save, Trash2, Edit2, X, Check } from 'lucide-react';

export default function Anotacoes() {
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [anotacoes, setAnotacoes] = useState([]);
  const [editando, setEditando] = useState(null);
  const [editTitulo, setEditTitulo] = useState('');
  const [editConteudo, setEditConteudo] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('diario_anotacoes');
    if (saved) setAnotacoes(JSON.parse(saved));
  }, []);

  const salvarAnotacao = () => {
    if (!conteudo.trim()) return;

    const novaAnotacao = {
      id: Date.now(),
      titulo: titulo.trim(),
      conteudo: conteudo.trim(),
      data: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      hora: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const novasAnotacoes = [novaAnotacao, ...anotacoes];
    setAnotacoes(novasAnotacoes);
    localStorage.setItem('diario_anotacoes', JSON.stringify(novasAnotacoes));

    setTitulo('');
    setConteudo('');
  };

  const excluirAnotacao = (id) => {
    const filtradas = anotacoes.filter(a => a.id !== id);
    setAnotacoes(filtradas);
    localStorage.setItem('diario_anotacoes', JSON.stringify(filtradas));
  };

  const iniciarEdicao = (anotacao) => {
    setEditando(anotacao.id);
    setEditTitulo(anotacao.titulo);
    setEditConteudo(anotacao.conteudo);
  };

  const salvarEdicao = (id) => {
    const editadas = anotacoes.map(a => 
      a.id === id ? { ...a, titulo: editTitulo, conteudo: editConteudo } : a
    );
    setAnotacoes(editadas);
    localStorage.setItem('diario_anotacoes', JSON.stringify(editadas));
    setEditando(null);
  };

  const cancelarEdicao = () => {
    setEditando(null);
    setEditTitulo('');
    setEditConteudo('');
  };

  return (
    <div className="space-y-8">
      {/* Formulário */}
      <section className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Registre seu dia</h3>
        
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Título (opcional)"
            value={titulo}
            onChange={e => setTitulo(e.target.value)}
            className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          
          <textarea
            placeholder="O que você quer registrar sobre o dia de hoje?"
            value={conteudo}
            onChange={e => setConteudo(e.target.value)}
            rows={6}
            className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
          />

          <div className="flex gap-2">
            <button
              onClick={salvarAnotacao}
              disabled={!conteudo.trim()}
              className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              Salvar anotação
            </button>
            <button
              onClick={() => {
                setTitulo('');
                setConteudo('');
              }}
              className="px-4 py-2 bg-muted text-muted-foreground font-medium rounded-lg hover:bg-muted/80 transition-colors"
            >
              Limpar
            </button>
          </div>
        </div>
      </section>

      {/* Anotações Salvas */}
      {anotacoes.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-foreground mb-4">Histórico ({anotacoes.length})</h3>
          <div className="space-y-4">
            {anotacoes.map(anotacao => (
              <div key={anotacao.id} className="bg-card border border-border rounded-lg p-5 hover:border-accent/40 transition-colors">
                {editando === anotacao.id ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editTitulo}
                      onChange={e => setEditTitulo(e.target.value)}
                      placeholder="Título"
                      className="w-full px-3 py-2 bg-background border border-border rounded text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                    <textarea
                      value={editConteudo}
                      onChange={e => setEditConteudo(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 bg-background border border-border rounded text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => salvarEdicao(anotacao.id)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded hover:bg-accent/90 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        Salvar
                      </button>
                      <button
                        onClick={cancelarEdicao}
                        className="flex items-center gap-1 px-3 py-1.5 bg-muted text-muted-foreground text-sm font-medium rounded hover:bg-muted/80 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        {anotacao.titulo && (
                          <h4 className="font-semibold text-foreground mb-1">{anotacao.titulo}</h4>
                        )}
                        <p className="text-xs text-muted-foreground">{anotacao.data} às {anotacao.hora}</p>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button
                          onClick={() => iniciarEdicao(anotacao)}
                          className="p-2 hover:bg-accent/10 rounded transition-colors text-muted-foreground hover:text-accent"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => excluirAnotacao(anotacao.id)}
                          className="p-2 hover:bg-destructive/10 rounded transition-colors text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">{anotacao.conteudo}</p>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
