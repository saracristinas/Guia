import React, { useState, useEffect } from 'react';
import { TrendingUp, BookOpen, Lightbulb, Clock, Target } from 'lucide-react';

export default function Evolucao() {
  const [stats, setStats] = useState({
    totalAnotacoes: 0,
    totalReflexoes: 0,
    totalConselhos: 0,
    ultimoRegistro: '',
    diasComRegistro: 0,
    sequenciaAtual: 0
  });

  useEffect(() => {
    atualizarEstatisticas();
  }, []);

  const atualizarEstatisticas = () => {
    const anotacoes = JSON.parse(localStorage.getItem('diario_anotacoes') || '[]');
    const reflexoes = JSON.parse(localStorage.getItem('diario_reflexoes') || '[]');
    const conselhos = JSON.parse(localStorage.getItem('diario_conselhos_salvos') || '[]');

    // Encontrar último registro
    const todosRegistros = [
      ...anotacoes.map(a => new Date(a.data + ' ' + a.hora)),
      ...reflexoes.map(r => new Date(r.data + ' ' + r.hora))
    ].sort((a, b) => b - a);

    const ultimoRegistro = todosRegistros[0]
      ? todosRegistros[0].toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        })
      : 'Nenhum registro ainda';

    // Calcular dias únicos com registro
    const diasUnicos = new Set();
    anotacoes.forEach(a => diasUnicos.add(a.data));
    reflexoes.forEach(r => diasUnicos.add(r.data));

    setStats({
      totalAnotacoes: anotacoes.length,
      totalReflexoes: reflexoes.length,
      totalConselhos: conselhos.length,
      ultimoRegistro,
      diasComRegistro: diasUnicos.size,
      sequenciaAtual: calcularSequencia(diasUnicos)
    });
  };

  const calcularSequencia = (diasUnicos) => {
    if (diasUnicos.size === 0) return 0;

    const hoje = new Date();
    const datas = Array.from(diasUnicos).map(d => {
      const [dia, mes, ano] = d.split('/');
      return new Date(ano, mes - 1, dia);
    }).sort((a, b) => b - a);

    let sequencia = 0;
    let dataAtual = new Date(hoje);
    dataAtual.setHours(0, 0, 0, 0);

    for (const data of datas) {
      if (data.getTime() === dataAtual.getTime()) {
        sequencia++;
        dataAtual.setDate(dataAtual.getDate() - 1);
      } else {
        break;
      }
    }

    return sequencia;
  };

  const percentualAnotacoes = Math.min(100, (stats.totalAnotacoes / 20) * 100);
  const percentualReflexoes = Math.min(100, (stats.totalReflexoes / 10) * 100);
  const percentualConselhos = Math.min(100, (stats.totalConselhos / 15) * 100);

  return (
    <div className="space-y-8">
      {/* Cards de Estatísticas */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Total de Anotações */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Anotações</p>
              <p className="text-3xl font-bold text-foreground mt-1">{stats.totalAnotacoes}</p>
            </div>
            <BookOpen className="w-8 h-8 text-accent/30" />
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-accent h-full transition-all"
              style={{ width: `${percentualAnotacoes}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Meta: 20 anotações</p>
        </div>

        {/* Total de Reflexões */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Reflexões</p>
              <p className="text-3xl font-bold text-foreground mt-1">{stats.totalReflexoes}</p>
            </div>
            <Target className="w-8 h-8 text-accent/30" />
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-accent h-full transition-all"
              style={{ width: `${percentualReflexoes}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Meta: 10 reflexões</p>
        </div>

        {/* Conselhos Salvos */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Conselhos Salvos</p>
              <p className="text-3xl font-bold text-foreground mt-1">{stats.totalConselhos}</p>
            </div>
            <Lightbulb className="w-8 h-8 text-accent/30" />
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-accent h-full transition-all"
              style={{ width: `${percentualConselhos}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Meta: 15 conselhos</p>
        </div>

        {/* Sequência */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sequência de Dias</p>
              <p className="text-3xl font-bold text-foreground mt-1">{stats.sequenciaAtual}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent/30" />
          </div>
          <p className="text-xs text-muted-foreground">dias consecutivos com registro</p>
        </div>
      </div>

      {/* Informações */}
      <div className="bg-foreground/5 border border-border rounded-lg p-6 space-y-3">
        <p className="text-sm font-medium text-foreground flex items-center gap-2">
          <Clock className="w-4 h-4 text-accent" />
          Último registro: <strong>{stats.ultimoRegistro}</strong>
        </p>
        <p className="text-sm font-medium text-foreground">
          Dias com registros: <strong>{stats.diasComRegistro}</strong>
        </p>
      </div>

      {/* Insights */}
      <section className="bg-accent/5 border border-accent/20 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Insights de evolução</h3>
        <ul className="space-y-2 text-sm text-foreground/80">
          {stats.totalAnotacoes >= 5 && (
            <li className="flex items-start gap-2">
              <span className="text-accent font-bold">✓</span>
              Você já tem {stats.totalAnotacoes} anotações! Com consistência, você terá um histórico rico de reflexão.
            </li>
          )}
          {stats.totalReflexoes >= 3 && (
            <li className="flex items-start gap-2">
              <span className="text-accent font-bold">✓</span>
              Excelente! {stats.totalReflexoes} reflexões ajudam a consolidar aprendizados.
            </li>
          )}
          {stats.sequenciaAtual >= 3 && (
            <li className="flex items-start gap-2">
              <span className="text-accent font-bold">✓</span>
              Sequência de {stats.sequenciaAtual} dias! Consistência é o seu maior aliado.
            </li>
          )}
          {stats.totalConselhos >= 5 && (
            <li className="flex items-start gap-2">
              <span className="text-accent font-bold">✓</span>
              {stats.totalConselhos} conselhos salvos. Você está construindo seu repertório pessoal.
            </li>
          )}
          {stats.diasComRegistro === 0 && (
            <li className="flex items-start gap-2">
              <span className="text-amber-600 font-bold">→</span>
              Comece fazendo uma anotação ou reflexão hoje. Pequenos passos criam grandes hábitos.
            </li>
          )}
        </ul>
      </section>

      {/* Dica Final */}
      <div className="text-center py-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Este diário é um espaço seu. Não é sobre quantidade, é sobre qualidade e consistência.<br />
          Use-o para conhecer melhor a si mesma e acompanhar seu crescimento.
        </p>
      </div>
    </div>
  );
}
