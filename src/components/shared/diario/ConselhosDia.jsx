import React, { useState, useEffect } from 'react';
import { Lightbulb, Heart, Trash2 } from 'lucide-react';
import {
  getConselhoDoDia,
  adicionarAoHistorico
} from '@/lib/conselhosData';

export default function ConselhosDia() {
  const [conselhoDoDia, setConselhoDoDia] = useState(null);
  const [conselhosAtivos, setConselhosAtivos] = useState([]);
  const [dataFormatada, setDataFormatada] = useState('');

  useEffect(() => {
    // Gerar conselho determinístico para o dia
    gerarConselhoDoDia();

    // Carregar conselhos salvos do localStorage
    const saved = localStorage.getItem('diario_conselhos_salvos');
    if (saved) setConselhosAtivos(JSON.parse(saved));
  }, []);

  const gerarConselhoDoDia = () => {
    // Gerar um conselho baseado na data (sempre o mesmo para o mesmo dia)
    const conselho = getConselhoDoDia();
    setConselhoDoDia(conselho);

    // Formatar data
    const hoje = new Date();
    const formatted = hoje.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    setDataFormatada(formatted.charAt(0).toUpperCase() + formatted.slice(1));
  };

  const salvarConselho = (conselho) => {
    if (!conselhosAtivos.some(c => c.id === conselho.id)) {
      const novoConselho = {
        ...conselho,
        dataSalva: new Date().toLocaleDateString('pt-BR')
      };

      const novosConselhos = [novoConselho, ...conselhosAtivos];
      setConselhosAtivos(novosConselhos);
      localStorage.setItem('diario_conselhos_salvos', JSON.stringify(novosConselhos));

      // Adicionar ao histórico do sistema
      adicionarAoHistorico(conselho);
    }
  };

  const excluirConselho = (id) => {
    const filtrados = conselhosAtivos.filter(c => c.id !== id);
    setConselhosAtivos(filtrados);
    localStorage.setItem('diario_conselhos_salvos', JSON.stringify(filtrados));
  };

  if (!conselhoDoDia) return null;

  return (
    <div className="space-y-8">
      {/* Conselho do Dia */}
      <section>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          💡 Conselho do Dia
        </h3>
        <p className="text-xs text-muted-foreground mb-4">{dataFormatada}</p>
        
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-6 hover:border-accent/40 transition-colors">
          <div className="flex items-start gap-4">
            <Lightbulb className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-base leading-relaxed text-foreground mb-4">
                {conselhoDoDia.texto}
              </p>
              <div className="flex gap-2 text-xs mb-4">
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full">
                  {conselhoDoDia.categoria}
                </span>
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full">
                  {conselhoDoDia.nivel}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => salvarConselho(conselhoDoDia)}
            className="mt-4 flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            <Heart className="w-4 h-4" />
            Salvar conselho
          </button>
        </div>
      </section>

      {/* Conselhos Salvos */}
      {conselhosAtivos.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            ❤️ Conselhos Salvos ({conselhosAtivos.length})
          </h3>
          <div className="space-y-3">
            {conselhosAtivos.map(conselho => (
              <div
                key={conselho.id}
                className="bg-foreground/5 border border-border rounded-lg p-4 hover:bg-foreground/10 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-foreground leading-relaxed">{conselho.texto}</p>
                    <div className="mt-2 flex gap-2 text-xs mb-2">
                      <span className="bg-foreground/10 text-foreground px-2 py-1 rounded">
                        {conselho.categoria}
                      </span>
                      <span className="bg-foreground/10 text-foreground px-2 py-1 rounded">
                        {conselho.nivel}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{conselho.dataSalva}</p>
                  </div>
                  <button
                    onClick={() => excluirConselho(conselho.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
