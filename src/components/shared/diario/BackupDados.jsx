import React, { useState } from 'react';
import { Download, Upload, AlertCircle, CheckCircle, FileJson, FileText, Table2, FileDown } from 'lucide-react';
import { exportarDados, EXPORT_FORMATS, FORMATO_INFO } from '@/lib/exportUtils';

export default function BackupDados() {
  const [mensagem, setMensagem] = useState('');
  const [tipoMensagem, setTipoMensagem] = useState('');
  const [formatoSelecionado, setFormatoSelecionado] = useState(EXPORT_FORMATS.JSON);
  const [exportando, setExportando] = useState(false);

  const handleExportarDados = async (formato) => {
    setExportando(true);
    
    // Coleta os dados crus do localStorage
    // (a normalização acontece dentro de exportarDados)
    const dadosRaw = {
      conselhos: localStorage.getItem('diario_conselhos_salvos'),
      conselhosHistorico: localStorage.getItem('diario_conselhos_historico'),
      anotacoes: localStorage.getItem('diario_anotacoes'),
      reflexoes: localStorage.getItem('diario_reflexoes'),
      exportadoEm: new Date().toLocaleString('pt-BR')
    };

    try {
      const resultado = await exportarDados(formato, dadosRaw);
      setTipoMensagem(resultado.sucesso ? 'sucesso' : 'erro');
      setMensagem(resultado.mensagem);
    } catch (erro) {
      setTipoMensagem('erro');
      setMensagem(`✗ Erro ao exportar: ${erro.message}`);
    } finally {
      setExportando(false);
      setTimeout(() => setMensagem(''), 5000);
    }
  };

  const importarDados = (event) => {
    const arquivo = event.target.files?.[0];
    if (!arquivo) return;

    const leitor = new FileReader();
    leitor.onload = (e) => {
      try {
        const dados = JSON.parse(e.target?.result);

        // Ao importar, tentamos reconhecer se já estão normalizados (arrays/objetos)
        // ou ainda em formato de string JSON. Normalizamos antes de salvar.
        const salvarCampo = (chave, valor) => {
          if (!valor) return;
          
          // Se é array ou objeto, serializa para armazenar no localStorage
          if (Array.isArray(valor) || typeof valor === 'object') {
            localStorage.setItem(`diario_${chave}`, JSON.stringify(valor));
          } else if (typeof valor === 'string') {
            // Se já é string, verifica se é JSON válido
            try {
              JSON.parse(valor);
              localStorage.setItem(`diario_${chave}`, valor);
            } catch {
              // Se não é JSON, serializa
              localStorage.setItem(`diario_${chave}`, JSON.stringify(valor));
            }
          }
        };

        salvarCampo('conselhos_salvos', dados.conselhos);
        salvarCampo('conselhos_historico', dados.conselhosHistorico);
        salvarCampo('anotacoes', dados.anotacoes);
        salvarCampo('reflexoes', dados.reflexoes);

        setTipoMensagem('sucesso');
        setMensagem('✓ Dados importados com sucesso! Atualize a página para ver as mudanças.');
        setTimeout(() => setMensagem(''), 5000);
      } catch (erro) {
        setTipoMensagem('erro');
        setMensagem('✗ Erro ao importar arquivo. Verifique se o arquivo é válido.');
        setTimeout(() => setMensagem(''), 5000);
      }
    };
    leitor.readAsText(arquivo);
    event.target.value = '';
  };

  const getIconFormato = (formato) => {
    switch (formato) {
      case EXPORT_FORMATS.JSON:
        return <FileJson className="w-4 h-4" />;
      case EXPORT_FORMATS.CSV:
        return <Table2 className="w-4 h-4" />;
      case EXPORT_FORMATS.EXCEL:
        return <Table2 className="w-4 h-4" />;
      case EXPORT_FORMATS.PDF:
        return <FileDown className="w-4 h-4" />;
      case EXPORT_FORMATS.TXT:
        return <FileText className="w-4 h-4" />;
      default:
        return <Download className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Aviso */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0" />
        <p className="text-sm text-amber-900 leading-relaxed">
          Seus dados ficam salvos no navegador. Se os dados forem limpos, suas anotações, conselhos e reflexões poderão ser perdidas. 
          Recomendamos exportar um backup periodicamente para garantir a segurança de suas informações.
        </p>
      </div>

      {/* Mensagens */}
      {mensagem && (
        <div className={`border rounded-lg p-4 flex items-center gap-2 ${
          tipoMensagem === 'sucesso'
            ? 'bg-green-50 border-green-200 text-green-800'
            : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{mensagem}</p>
        </div>
      )}

      {/* Exportar */}
      <section>
        <h3 className="text-lg font-semibold text-foreground mb-4">📥 Exportar Dados</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Escolha o formato desejado e baixe seus dados. Todos os formatos contêm o conteúdo real e completo dos seus dados.
        </p>
        
        <div className="space-y-4">
          {/* Seletor de Formato */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Object.values(EXPORT_FORMATS).map((formato) => {
              const info = FORMATO_INFO[formato];
              const isSelected = formatoSelecionado === formato;
              
              return (
                <button
                  key={formato}
                  onClick={() => setFormatoSelecionado(formato)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    isSelected
                      ? 'border-accent bg-accent/10 shadow-sm'
                      : 'border-border hover:border-accent/50'
                  }`}
                  disabled={exportando}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {getIconFormato(formato)}
                    <span className="font-semibold text-sm">{info.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{info.descricao}</p>
                </button>
              );
            })}
          </div>

          {/* Botão de Exportação */}
          <button
            onClick={() => handleExportarDados(formatoSelecionado)}
            disabled={exportando}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            {exportando ? 'Exportando...' : `Exportar em ${FORMATO_INFO[formatoSelecionado].label}`}
          </button>

          {/* Info sobre os formatos */}
          <div className="bg-foreground/5 border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground">
              <strong>Dica de Uso:</strong>
            </p>
            <ul className="text-xs text-muted-foreground mt-2 space-y-1">
              <li>• <strong>JSON:</strong> Para fazer backup completo e restauração. Todos os dados estruturados.</li>
              <li>• <strong>CSV:</strong> Para análise em planilhas. Dados em linhas e colunas organizadas.</li>
              <li>• <strong>Excel:</strong> Para visualização profissional. Múltiplas abas (Anotações, Conselhos, Reflexões, Resumo).</li>
              <li>• <strong>PDF:</strong> Para compartilhamento e visualização bonita. Relatório profissional e formatado.</li>
              <li>• <strong>Texto:</strong> Para visualização simples e backup em texto puro.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Importar */}
      <section>
        <h3 className="text-lg font-semibold text-foreground mb-2">📤 Importar Dados</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Carregue um arquivo .json anteriormente exportado para restaurar seus dados. Os dados serão mesclados com os existentes.
        </p>
        <label className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-lg hover:border-accent/40 transition-colors cursor-pointer">
          <Upload className="w-4 h-4" />
          <span className="font-medium">Selecionar arquivo JSON</span>
          <input
            type="file"
            accept=".json"
            onChange={importarDados}
            className="hidden"
          />
        </label>
      </section>

      {/* Informações */}
      <section className="bg-foreground/5 border border-border rounded-lg p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">❓ Como Usar</h3>
        <ul className="space-y-2 text-sm text-foreground/80">
          <li>• <strong>Exportar:</strong> Clique no botão acima para baixar um arquivo com todos os seus dados em um dos formatos disponíveis.</li>
          <li>• <strong>Guardar:</strong> Mantenha esse arquivo em um local seguro (Dropbox, Google Drive, pendrive, etc).</li>
          <li>• <strong>Importar:</strong> Se precisar restaurar os dados, carregue o arquivo JSON aqui.</li>
          <li>• <strong>Frequência:</strong> Recomendamos fazer backup toda semana ou após realizar reflexões e anotações importantes.</li>
          <li>• <strong>Formatos:</strong> Todos os formatos contêm o conteúdo real e completo dos seus dados. Escolha o que preferir usar.</li>
        </ul>
      </section>
    </div>
  );
}
