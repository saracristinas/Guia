import React, { useState, useEffect } from 'react';
import { Save, Trash2, Edit2, X, Check } from 'lucide-react';

const PERGUNTAS = [
  { id: 'bem', label: 'O que eu fiz bem hoje?' },
  { id: 'insegura', label: 'Onde me senti insegura?' },
  { id: 'posicionamento', label: 'Eu me posicionei ou me escondi?' },
  { id: 'prejuizo', label: 'Fiz algo que pode me prejudicar profissionalmente?' },
  { id: 'diferente', label: 'O que eu faria diferente amanhã?' },
  { id: 'aprendi', label: 'O que eu aprendi sobre mim hoje?' },
];

export default function Reflexao() {
  const [respostas, setRespostas] = useState({});
  const [reflexoes, setReflexoes] = useState([]);
  const [editando, setEditando] = useState(null);
  const [editRespostas, setEditRespostas] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('diario_reflexoes');
    if (saved) setReflexoes(JSON.parse(saved));
  }, []);

  const handleRespostaChange = (perguntaId, valor) => {
    setRespostas(prev => ({
      ...prev,
      [perguntaId]: valor
    }));
  };

  const salvarReflexao = () => {
    if (Object.values(respostas).every(r => !r?.trim())) return;

    const novaReflexao = {
      id: Date.now(),
      data: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      hora: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      respostas: { ...respostas }
    };

    const novasReflexoes = [novaReflexao, ...reflexoes];
    setReflexoes(novasReflexoes);
    localStorage.setItem('diario_reflexoes', JSON.stringify(novasReflexoes));

    setRespostas({});
  };

  const excluirReflexao = (id) => {
    const filtradas = reflexoes.filter(r => r.id !== id);
    setReflexoes(filtradas);
    localStorage.setItem('diario_reflexoes', JSON.stringify(filtradas));
  };

  const iniciarEdicao = (reflexao) => {
    setEditando(reflexao.id);
    setEditRespostas({ ...reflexao.respostas });
  };

  const salvarEdicao = (id) => {
    const editadas = reflexoes.map(r =>
      r.id === id ? { ...r, respostas: editRespostas } : r
    );
    setReflexoes(editadas);
    localStorage.setItem('diario_reflexoes', JSON.stringify(editadas));
    setEditando(null);
  };

  const cancelarEdicao = () => {
    setEditando(null);
    setEditRespostas({});
  };

  return (
    <div className="space-y-8">
      {/* Formulário */}
      <section className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Reflexão do dia</h3>
        
        <div className="space-y-6">
          {PERGUNTAS.map(pergunta => (
            <div key={pergunta.id}>
              <label className="block text-sm font-medium text-foreground mb-2">
                {pergunta.label}
              </label>
              <textarea
                value={respostas[pergunta.id] || ''}
                onChange={e => handleRespostaChange(pergunta.id, e.target.value)}
                placeholder="Sua resposta..."
                rows={3}
                className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
              />
            </div>
          ))}

          <button
            onClick={salvarReflexao}
            className="w-full px-4 py-2 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Salvar reflexão
          </button>
        </div>
      </section>

      {/* Reflexões Salvas */}
      {reflexoes.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-foreground mb-4">Histórico ({reflexoes.length})</h3>
          <div className="space-y-4">
            {reflexoes.map(reflexao => (
              <div key={reflexao.id} className="bg-card border border-border rounded-lg p-5">
                {editando === reflexao.id ? (
                  <div className="space-y-4">
                    {PERGUNTAS.map(pergunta => (
                      <div key={pergunta.id}>
                        <label className="block text-xs font-medium text-muted-foreground mb-1">
                          {pergunta.label}
                        </label>
                        <textarea
                          value={editRespostas[pergunta.id] || ''}
                          onChange={e => setEditRespostas(prev => ({
                            ...prev,
                            [pergunta.id]: e.target.value
                          }))}
                          rows={2}
                          className="w-full px-3 py-2 bg-background border border-border rounded text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                        />
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <button
                        onClick={() => salvarEdicao(reflexao.id)}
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
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-foreground">{reflexao.data}</p>
                        <p className="text-xs text-muted-foreground">{reflexao.hora}</p>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button
                          onClick={() => iniciarEdicao(reflexao)}
                          className="p-2 hover:bg-accent/10 rounded transition-colors text-muted-foreground hover:text-accent"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => excluirReflexao(reflexao.id)}
                          className="p-2 hover:bg-destructive/10 rounded transition-colors text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {PERGUNTAS.map(pergunta => (
                        reflexao.respostas[pergunta.id] && (
                          <div key={pergunta.id} className="border-l-2 border-accent/30 pl-3 py-1">
                            <p className="text-xs font-medium text-muted-foreground">{pergunta.label}</p>
                            <p className="text-sm text-foreground/80 mt-1 whitespace-pre-wrap">{reflexao.respostas[pergunta.id]}</p>
                          </div>
                        )
                      ))}
                    </div>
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
