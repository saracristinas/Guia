import * as XLSX from 'xlsx';
import html2pdf from 'html2pdf.js';

export const EXPORT_FORMATS = {
  JSON: 'json',
  CSV: 'csv',
  EXCEL: 'excel',
  PDF: 'pdf',
  TXT: 'txt'
};

// ============================================================================
// FUNÇÕES AUXILIARES DE NORMALIZAÇÃO
// ============================================================================

/**
 * Normaliza dados do localStorage - converte strings JSON para arrays/objetos reais
 */
function normalizeStorageData(rawData) {
  return {
    conselhos: parseStorageField(rawData.conselhos, []),
    conselhosHistorico: parseStorageField(rawData.conselhosHistorico, []),
    anotacoes: parseStorageField(rawData.anotacoes, []),
    reflexoes: parseStorageField(rawData.reflexoes, []),
    exportadoEm: rawData.exportadoEm
  };
}

/**
 * Faz parse seguro de um campo do storage
 */
function parseStorageField(value, defaultValue = null) {
  if (!value) return defaultValue;
  
  try {
    // Se é uma string, tenta fazer parse JSON
    if (typeof value === 'string') {
      return JSON.parse(value);
    }
    // Se já é um objeto, retorna como está
    return value;
  } catch (e) {
    console.error('Erro ao fazer parse do campo:', e);
    return defaultValue;
  }
}

/**
 * Escapa caracteres especiais para CSV
 */
function escapeCSV(str) {
  if (!str) return '';
  const string = String(str).replace(/"/g, '""');
  return `"${string}"`;
}

/**
 * Gera CSV delimitado com ponto-e-vírgula para Excel pt-BR
 * Adiciona 'sep=;' na primeira linha para indicar o separador
 */
function generateDelimitedCSV(rows) {
  return 'sep=;\r\n' + rows.map(row => row.map(escapeCSV).join(';')).join('\r\n');
}

/**
 * Cria título formatado para seções de texto
 */
function makeSectionTitle(title) {
  const line = '═'.repeat(50);
  return `\n${line}\n${title}\n${line}\n`;
}

// ============================================================================
// EXPORTAÇÃO PARA JSON (CORRETO - SEM SERIALIZAÇÃO DUPLA)
// ============================================================================

function getJSONData(normalizedData) {
  return {
    conselhos: normalizedData.conselhos,
    conselhosHistorico: normalizedData.conselhosHistorico,
    anotacoes: normalizedData.anotacoes,
    reflexoes: normalizedData.reflexoes,
    exportadoEm: normalizedData.exportadoEm
  };
}

// ============================================================================
// EXPORTAÇÃO PARA CSV - MÚLTIPLOS ARQUIVOS COM ENCODING CORRETO
// ============================================================================

/**
 * Gera CSV de Anotações
 */
function generateAnotacoesCSV(anotacoes) {
  if (!anotacoes || anotacoes.length === 0) return null;
  
  const rows = [['ID', 'Título', 'Conteúdo', 'Data', 'Hora']];
  
  anotacoes.forEach(item => {
    rows.push([
      item.id || '',
      item.titulo || '',
      item.conteudo || '',
      item.data || '',
      item.hora || ''
    ]);
  });

  return generateDelimitedCSV(rows);
}

/**
 * Gera CSV de Conselhos Salvos
 */
function generateConselhosCSV(conselhos) {
  if (!conselhos || conselhos.length === 0) return null;
  
  const rows = [['ID', 'Categoria', 'Nível', 'Texto', 'Data Salva']];
  
  conselhos.forEach(item => {
    rows.push([
      item.id || '',
      item.categoria || '',
      item.nivel || '',
      item.texto || '',
      item.dataSalva || ''
    ]);
  });

  return generateDelimitedCSV(rows);
}

/**
 * Gera CSV de Histórico de Conselhos
 */
function generateHistoricoCSV(historico) {
  if (!historico || historico.length === 0) return null;
  
  const rows = [['Tipo', 'Conselho', 'Data']];
  
  historico.forEach(item => {
    rows.push([
      item.tipo || '',
      item.conselho || '',
      item.data || ''
    ]);
  });

  return generateDelimitedCSV(rows);
}

/**
 * Gera CSV de Reflexões
 */
function generateReflexoesCSV(reflexoes) {
  if (!reflexoes || reflexoes.length === 0) return null;
  
  const rows = [['ID', 'Data', 'Pergunta', 'Resposta']];
  
  reflexoes.forEach(item => {
    if (item.respostas && typeof item.respostas === 'object') {
      Object.entries(item.respostas).forEach(([pergunta, resposta]) => {
        rows.push([
          item.id || '',
          item.data || '',
          pergunta,
          resposta || ''
        ]);
      });
    }
  });

  return generateDelimitedCSV(rows);
}

// ============================================================================
// EXPORTAÇÃO PARA EXCEL COM MÚLTIPLAS ABAS
// ============================================================================

function convertToExcel(normalizedData) {
  const workbook = XLSX.utils.book_new();

  // Função auxiliar para aplicar wrap text
  function applyWrapText(sheet, rows, colToWrap = []) {
    for (let rowIdx = 0; rowIdx < rows.length; rowIdx++) {
      for (let colIdx = 0; colIdx < rows[rowIdx].length; colIdx++) {
        if (colToWrap.length === 0 || colToWrap.includes(colIdx)) {
          const cellRef = XLSX.utils.encode_cell({ r: rowIdx, c: colIdx });
          if (!sheet[cellRef]) sheet[cellRef] = {};
          sheet[cellRef].alignment = { wrapText: true, vertical: 'top' };
        }
      }
    }
  }

  // ========== Aba: Resumo ==========
  const resumoData = [
    ['Relatório de Desenvolvimento Pessoal', ''],
    ['Exportado em:', normalizedData.exportadoEm],
    ['', ''],
    ['Total de Anotações', (normalizedData.anotacoes || []).length],
    ['Total de Reflexões', (normalizedData.reflexoes || []).length],
    ['Total de Conselhos Salvos', (normalizedData.conselhos || []).length],
    ['Total de Histórico', (normalizedData.conselhosHistorico || []).length]
  ];
  const resumoSheet = XLSX.utils.aoa_to_sheet(resumoData);
  resumoSheet['!cols'] = [{ wch: 30 }, { wch: 25 }];
  resumoSheet['!rows'] = [{ hpx: 25 }];
  XLSX.utils.book_append_sheet(workbook, resumoSheet, 'Resumo');

  // ========== Aba: Anotações ==========
  const anotacoesData = [
    ['ID', 'Título', 'Conteúdo', 'Data', 'Hora']
  ];
  if (normalizedData.anotacoes && normalizedData.anotacoes.length > 0) {
    normalizedData.anotacoes.forEach(item => {
      anotacoesData.push([
        item.id || '',
        item.titulo || '',
        item.conteudo || '',
        item.data || '',
        item.hora || ''
      ]);
    });
  }
  const anotacoesSheet = XLSX.utils.aoa_to_sheet(anotacoesData);
  anotacoesSheet['!cols'] = [
    { wch: 12 },   // ID
    { wch: 25 },   // Título
    { wch: 50 },   // Conteúdo
    { wch: 14 },   // Data
    { wch: 10 }    // Hora
  ];
  // Aplicar wrap text nas colunas de conteúdo (índices 1, 2)
  applyWrapText(anotacoesSheet, anotacoesData, [1, 2]);
  XLSX.utils.book_append_sheet(workbook, anotacoesSheet, 'Anotações');

  // ========== Aba: Conselhos ==========
  const conselhosData = [
    ['ID', 'Categoria', 'Nível', 'Texto', 'Data Salva']
  ];
  if (normalizedData.conselhos && normalizedData.conselhos.length > 0) {
    normalizedData.conselhos.forEach(item => {
      conselhosData.push([
        item.id || '',
        item.categoria || '',
        item.nivel || '',
        item.texto || '',
        item.dataSalva || ''
      ]);
    });
  }
  const conselhosSheet = XLSX.utils.aoa_to_sheet(conselhosData);
  conselhosSheet['!cols'] = [
    { wch: 12 },   // ID
    { wch: 20 },   // Categoria
    { wch: 15 },   // Nível
    { wch: 55 },   // Texto
    { wch: 16 }    // Data Salva
  ];
  // Aplicar wrap text nas colunas de texto (índices 1, 3)
  applyWrapText(conselhosSheet, conselhosData, [1, 3]);
  XLSX.utils.book_append_sheet(workbook, conselhosSheet, 'Conselhos');

  // ========== Aba: Histórico de Conselhos ==========
  const historicoData = [
    ['Tipo', 'Conselho', 'Data']
  ];
  if (normalizedData.conselhosHistorico && normalizedData.conselhosHistorico.length > 0) {
    normalizedData.conselhosHistorico.forEach(item => {
      historicoData.push([
        item.tipo || '',
        item.conselho || '',
        item.data || ''
      ]);
    });
  }
  const historicoSheet = XLSX.utils.aoa_to_sheet(historicoData);
  historicoSheet['!cols'] = [
    { wch: 15 },   // Tipo
    { wch: 55 },   // Conselho
    { wch: 16 }    // Data
  ];
  // Aplicar wrap text na coluna de conselho (índice 1)
  applyWrapText(historicoSheet, historicoData, [1]);
  XLSX.utils.book_append_sheet(workbook, historicoSheet, 'Histórico');

  // ========== Aba: Reflexões ==========
  const reflexoesData = [
    ['ID', 'Data', 'Pergunta', 'Resposta']
  ];
  if (normalizedData.reflexoes && normalizedData.reflexoes.length > 0) {
    normalizedData.reflexoes.forEach(item => {
      if (item.respostas && typeof item.respostas === 'object') {
        Object.entries(item.respostas).forEach(([pergunta, resposta]) => {
          reflexoesData.push([
            item.id || '',
            item.data || '',
            pergunta,
            resposta || ''
          ]);
        });
      }
    });
  }
  const reflexoesSheet = XLSX.utils.aoa_to_sheet(reflexoesData);
  reflexoesSheet['!cols'] = [
    { wch: 12 },   // ID
    { wch: 14 },   // Data
    { wch: 35 },   // Pergunta
    { wch: 50 }    // Resposta
  ];
  // Aplicar wrap text nas colunas de pergunta e resposta (índices 2, 3)
  applyWrapText(reflexoesSheet, reflexoesData, [2, 3]);
  XLSX.utils.book_append_sheet(workbook, reflexoesSheet, 'Reflexões');

  return workbook;
}

// ============================================================================
// EXPORTAÇÃO PARA TXT FORMATADO
// ============================================================================

function convertToText(normalizedData) {
  let texto = '';
  const dataExport = new Date().toLocaleString('pt-BR');

  // Cabeçalho
  texto += makeSectionTitle('RELATÓRIO DE DESENVOLVIMENTO PESSOAL');
  texto += `\nData de Exportação: ${normalizedData.exportadoEm}\n`;
  texto += `Gerado em: ${dataExport}\n`;

  // Resumo
  texto += makeSectionTitle('RESUMO');
  texto += `Total de Anotações: ${(normalizedData.anotacoes || []).length}\n`;
  texto += `Total de Reflexões: ${(normalizedData.reflexoes || []).length}\n`;
  texto += `Total de Conselhos Salvos: ${(normalizedData.conselhos || []).length}\n`;
  texto += `Total de Histórico: ${(normalizedData.conselhosHistorico || []).length}\n`;

  // Anotações
  if (normalizedData.anotacoes && normalizedData.anotacoes.length > 0) {
    texto += makeSectionTitle('ANOTAÇÕES');
    normalizedData.anotacoes.forEach((item, idx) => {
      texto += `\n[${idx + 1}] ${item.data} - ${item.hora}\n`;
      texto += `Título: ${item.titulo || '(sem título)'}\n`;
      texto += `Conteúdo:\n${item.conteudo}\n`;
      texto += '\n' + '─'.repeat(50) + '\n';
    });
  }

  // Conselhos Salvos
  if (normalizedData.conselhos && normalizedData.conselhos.length > 0) {
    texto += makeSectionTitle('CONSELHOS SALVOS');
    normalizedData.conselhos.forEach((item, idx) => {
      texto += `\n[${idx + 1}] ${item.dataSalva}\n`;
      texto += `Categoria: ${item.categoria}\n`;
      texto += `Nível: ${item.nivel}\n`;
      texto += `Texto:\n${item.texto}\n`;
      texto += '\n' + '─'.repeat(50) + '\n';
    });
  }

  // Reflexões
  if (normalizedData.reflexoes && normalizedData.reflexoes.length > 0) {
    texto += makeSectionTitle('REFLEXÕES');
    normalizedData.reflexoes.forEach((item, idx) => {
      texto += `\n[${idx + 1}] ${item.data}\n`;
      if (item.respostas && typeof item.respostas === 'object') {
        Object.entries(item.respostas).forEach(([pergunta, resposta]) => {
          texto += `\nP: ${pergunta}\nR: ${resposta}\n`;
        });
      }
      texto += '\n' + '─'.repeat(50) + '\n';
    });
  }

  // Histórico
  if (normalizedData.conselhosHistorico && normalizedData.conselhosHistorico.length > 0) {
    texto += makeSectionTitle('HISTÓRICO DE CONSELHOS');
    normalizedData.conselhosHistorico.forEach((item, idx) => {
      texto += `\n[${idx + 1}] ${item.data}\n`;
      texto += `Tipo: ${item.tipo}\n`;
      texto += `Conselho: ${item.conselho}\n`;
      texto += '\n' + '─'.repeat(50) + '\n';
    });
  }

  // Rodapé
  texto += makeSectionTitle('FIM DO RELATÓRIO');
  texto += '\nArquivo gerado automaticamente pelo Sistema de Diário Desenvolvimento\n';
  texto += 'Para importar estes dados, use a opção de importação JSON no sistema.\n';

  return texto;
}

// ============================================================================
// EXPORTAÇÃO PARA PDF COM LAYOUT PROFISSIONAL
// ============================================================================

/**
 * Gera HTML do relatório PDF (fragmento, sem estrutura HTML)
 * Retorna apenas a div do relatório com estilos incorporados
 */
function generatePDFHTML(normalizedData) {
  const {
    conselhos = [],
    anotacoes = [],
    reflexoes = [],
    conselhosHistorico = [],
    exportadoEm = ''
  } = normalizedData;

  const totalAnotacoes = anotacoes.length;
  const totalReflexoes = reflexoes.length;
  const totalConselhos = conselhos.length;
  const totalHistorico = conselhosHistorico.length;

  // Renderiza seção de conselhos
  let conselhosHTML = '';
  if (totalConselhos > 0) {
    conselhosHTML = conselhos.map(item => {
      const texto = (item.texto || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
      return `
        <article class="entry-card">
          <div class="entry-top">
            <span class="entry-badge">${item.categoria || 'N/A'} • ${item.nivel || 'N/A'}</span>
            <span class="entry-date">${item.dataSalva || ''}</span>
          </div>
          <p class="entry-text">${texto}</p>
        </article>
      `;
    }).join('');
  } else {
    conselhosHTML = '<div class="empty-state">Nenhum conselho salvo.</div>';
  }

  // Renderiza seção de anotações
  let anotacoesHTML = '';
  if (totalAnotacoes > 0) {
    anotacoesHTML = anotacoes.map(item => {
      const conteudo = (item.conteudo || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
      return `
        <article class="entry-card">
          <div class="entry-top">
            <span class="entry-badge">Anotação</span>
            <span class="entry-date">${item.data || ''} - ${item.hora || ''}</span>
          </div>
          ${item.titulo ? `<h3 class="entry-title">${(item.titulo || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</h3>` : ''}
          <p class="entry-text">${conteudo}</p>
        </article>
      `;
    }).join('');
  } else {
    anotacoesHTML = '<div class="empty-state">Nenhuma anotação salva.</div>';
  }

  // Renderiza seção de reflexões
  let reflexoesHTML = '';
  if (totalReflexoes > 0) {
    reflexoesHTML = reflexoes.map(item => {
      const respostasHTML = item.respostas ? Object.entries(item.respostas).map(([pergunta, resposta]) => {
        const respostaTexto = (resposta || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
        return `
          <div class="reflection-block">
            <div class="reflection-question">${(pergunta || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
            <div class="reflection-answer">${respostaTexto}</div>
          </div>
        `;
      }).join('') : '';

      return `
        <article class="entry-card">
          <div class="entry-top">
            <span class="entry-badge">Reflexão</span>
            <span class="entry-date">${item.data || ''}</span>
          </div>
          ${respostasHTML}
        </article>
      `;
    }).join('');
  } else {
    reflexoesHTML = '<div class="empty-state">Nenhuma reflexão salva.</div>';
  }

  // Renderiza seção de histórico
  let historicoHTML = '';
  if (totalHistorico > 0) {
    historicoHTML = conselhosHistorico.map(item => {
      const conselho = (item.conselho || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
      return `
        <article class="entry-card">
          <div class="entry-top">
            <span class="entry-badge">${item.tipo || 'Conselho'}</span>
            <span class="entry-date">${item.data || ''}</span>
          </div>
          <p class="entry-text">${conselho}</p>
        </article>
      `;
    }).join('');
  } else {
    historicoHTML = '';
  }

  // Retorna fragmento HTML (sem <!DOCTYPE html>, <html>, <head>, <body>)
  const html = `<div class="pdf-report" style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #2d3748; line-height: 1.6; background: white; padding: 20mm; width: 210mm; max-width: 100%;">
  <style>
    .pdf-report * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .pdf-report {
      background: white;
    }

    .report-header {
      border-bottom: 3px solid #4f46e5;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }

    .report-title {
      font-size: 28px;
      font-weight: 700;
      color: #1a365d;
      margin-bottom: 8px;
    }

    .report-subtitle {
      font-size: 14px;
      color: #718096;
      margin-bottom: 12px;
    }

    .report-meta {
      font-size: 12px;
      color: #4a5568;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 15px;
      margin-bottom: 30px;
    }

    .summary-card {
      background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
      border: 1px solid #cbd5e0;
      border-radius: 8px;
      padding: 15px;
      text-align: center;
    }

    .summary-label {
      font-size: 11px;
      color: #718096;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
      margin-bottom: 6px;
    }

    .summary-value {
      font-size: 24px;
      font-weight: 700;
      color: #1a365d;
    }

    .section {
      margin-bottom: 35px;
      page-break-inside: avoid;
    }

    .section-title {
      font-size: 20px;
      font-weight: 700;
      color: #1a1a1a;
      border-left: 4px solid #4f46e5;
      padding-left: 12px;
      margin-bottom: 15px;
    }

    .entry-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 15px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }

    .entry-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }

    .entry-badge {
      display: inline-block;
      background: #edf2f7;
      color: #2d3748;
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 600;
      border: 1px solid #cbd5e0;
    }

    .entry-date {
      font-size: 12px;
      color: #718096;
      font-weight: 500;
    }

    .entry-title {
      font-size: 16px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 8px;
      margin-top: 0;
    }

    .entry-text {
      font-size: 13px;
      color: #4a5568;
      white-space: pre-wrap;
      word-wrap: break-word;
      line-height: 1.6;
    }

    .reflection-block {
      background: #f7fafc;
      border-left: 3px solid #cbd5e0;
      border-radius: 4px;
      padding: 10px 12px;
      margin-top: 10px;
      page-break-inside: avoid;
    }

    .reflection-question {
      font-weight: 600;
      color: #2d3748;
      font-size: 12px;
      margin-bottom: 6px;
    }

    .reflection-answer {
      font-size: 12px;
      color: #4a5568;
      white-space: pre-wrap;
      word-wrap: break-word;
      line-height: 1.5;
    }

    .empty-state {
      padding: 20px;
      border: 1px dashed #cbd5e0;
      border-radius: 6px;
      background: #f7fafc;
      color: #718096;
      text-align: center;
      font-style: italic;
      font-size: 13px;
    }

    .report-footer {
      border-top: 2px solid #e2e8f0;
      margin-top: 30px;
      padding-top: 15px;
      font-size: 11px;
      color: #718096;
      text-align: center;
    }
  </style>

  <header class="report-header">
    <h1 class="report-title">📈 Relatório de Desenvolvimento Pessoal</h1>
    <p class="report-subtitle">Resumo das anotações, reflexões e conselhos salvos</p>
    <div class="report-meta">
      <strong>Exportado em:</strong> ${exportadoEm}
    </div>
  </header>

  <section class="summary-grid">
    <div class="summary-card">
      <div class="summary-label">Anotações</div>
      <div class="summary-value">${totalAnotacoes}</div>
    </div>
    <div class="summary-card">
      <div class="summary-label">Reflexões</div>
      <div class="summary-value">${totalReflexoes}</div>
    </div>
    <div class="summary-card">
      <div class="summary-label">Conselhos</div>
      <div class="summary-value">${totalConselhos}</div>
    </div>
    ${totalHistorico > 0 ? `
    <div class="summary-card">
      <div class="summary-label">Histórico</div>
      <div class="summary-value">${totalHistorico}</div>
    </div>
    ` : ''}
  </section>

  ${totalConselhos > 0 ? `
  <section class="section">
    <h2 class="section-title">💡 Conselhos Salvos</h2>
    ${conselhosHTML}
  </section>
  ` : ''}

  ${totalAnotacoes > 0 ? `
  <section class="section">
    <h2 class="section-title">📝 Anotações</h2>
    ${anotacoesHTML}
  </section>
  ` : ''}

  ${totalReflexoes > 0 ? `
  <section class="section">
    <h2 class="section-title">🔍 Reflexões</h2>
    ${reflexoesHTML}
  </section>
  ` : ''}

  ${totalHistorico > 0 ? `
  <section class="section">
    <h2 class="section-title">📚 Histórico de Conselhos</h2>
    ${historicoHTML}
  </section>
  ` : ''}

  <footer class="report-footer">
    Guia de Desenvolvimento Profissional • Documento gerado automaticamente
  </footer>
</div>`;

  return html;
}

/**
 * Exporta PDF de forma correta
 * Cria container temporário real no DOM, espera renderização e exporta conteúdo
 */
async function convertToPDF(normalizedData) {
  return new Promise((resolve) => {
    try {
      const htmlContent = generatePDFHTML(normalizedData);

      // Cria container temporário real no DOM
      const container = document.createElement('div');
      container.innerHTML = htmlContent;
      container.style.position = 'fixed';
      container.style.top = '0';
      container.style.left = '0';
      container.style.zIndex = '-1';
      container.style.width = '210mm';
      container.style.background = '#fff';
      container.style.visibility = 'hidden';

      document.body.appendChild(container);

      // Aguarda renderização do DOM
      setTimeout(async () => {
        try {
          const target = container.firstElementChild;

          const opts = {
            margin: 8,
            filename: `relatorio_desenvolvimento_${new Date().toISOString().split('T')[0]}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: {
              scale: 2,
              backgroundColor: '#ffffff',
              useCORS: true
            },
            jsPDF: {
              unit: 'mm',
              format: 'a4',
              orientation: 'portrait'
            }
          };

          await html2pdf().set(opts).from(target).save();
        } finally {
          document.body.removeChild(container);
          resolve();
        }
      }, 300);
    } catch (erro) {
      console.error('Erro ao gerar PDF:', erro);
      resolve();
    }
  });
}

// ============================================================================
// EXPORTAÇÃO PRINCIPAL
// ============================================================================

/**
 * Função principal de exportação
 * Normaliza os dados e exporta no formato especificado
 */
export async function exportarDados(formato, rawData) {
  try {
    // 1. Normaliza os dados (converte strings JSON em arrays/objetos reais)
    const normalizedData = normalizeStorageData(rawData);

    // 2. Gera o arquivo no formato solicitado
    const timestamp = new Date().toISOString().split('T')[0];

    switch (formato) {
      case EXPORT_FORMATS.JSON: {
        // JSON correto - SEM serialização dupla
        const jsonData = getJSONData(normalizedData);
        const elemento = document.createElement('a');
        elemento.href = 'data:text/json;charset=utf-8,' + encodeURIComponent(
          JSON.stringify(jsonData, null, 2)
        );
        elemento.download = `relatorio_desenvolvimento_${timestamp}.json`;
        document.body.appendChild(elemento);
        elemento.click();
        document.body.removeChild(elemento);
        break;
      }

      case EXPORT_FORMATS.CSV: {
        // Exporta múltiplos CSVs com encoding UTF-8 BOM correto
        const csvs = [
          { nome: 'anotacoes', conteudo: generateAnotacoesCSV(normalizedData.anotacoes) },
          { nome: 'conselhos', conteudo: generateConselhosCSV(normalizedData.conselhos) },
          { nome: 'historico_conselhos', conteudo: generateHistoricoCSV(normalizedData.conselhosHistorico) },
          { nome: 'reflexoes', conteudo: generateReflexoesCSV(normalizedData.reflexoes) }
        ];

        // Exporta cada CSV que tem conteúdo
        csvs.forEach(csv => {
          if (csv.conteudo) {
            // Adiciona BOM UTF-8 para Excel pt-BR interpretar corretamente
            const BOM = '\uFEFF';
            const csvComBOM = BOM + csv.conteudo;
            const blob = new Blob([csvComBOM], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${csv.nome}_${timestamp}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
            
            // Pequeno delay entre downloads
            setTimeout(() => {}, 100);
          }
        });
        break;
      }

      case EXPORT_FORMATS.EXCEL: {
        // XLSX com múltiplas abas formatadas
        const workbook = convertToExcel(normalizedData);
        XLSX.writeFile(workbook, `relatorio_desenvolvimento_${timestamp}.xlsx`);
        break;
      }

      case EXPORT_FORMATS.PDF: {
        // PDF profissional com layout bonito
        await convertToPDF(normalizedData);
        break;
      }

      case EXPORT_FORMATS.TXT: {
        // Texto bem formatado
        const texto = convertToText(normalizedData);
        const blob = new Blob([texto], { type: 'text/plain;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `relatorio_desenvolvimento_${timestamp}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        break;
      }

      default:
        throw new Error(`Formato desconhecido: ${formato}`);
    }

    return { sucesso: true, mensagem: '✓ Exportação realizada com sucesso!' };
  } catch (erro) {
    console.error('Erro na exportação:', erro);
    return {
      sucesso: false,
      mensagem: `✗ Erro ao exportar: ${erro.message}`
    };
  }
}

/**
 * Função auxiliar para obter dados do localStorage de forma normalizada
 */
export function getBackupData() {
  return normalizeStorageData({
    conselhos: localStorage.getItem('diario_conselhos_salvos'),
    conselhosHistorico: localStorage.getItem('diario_conselhos_historico'),
    anotacoes: localStorage.getItem('diario_anotacoes'),
    reflexoes: localStorage.getItem('diario_reflexoes'),
    exportadoEm: new Date().toLocaleString('pt-BR')
  });
}

/**
 * Informações sobre cada formato
 */
export const FORMATO_INFO = {
  [EXPORT_FORMATS.JSON]: {
    label: 'JSON',
    descricao: 'Formato estruturado para importação segura',
    extensao: '.json'
  },
  [EXPORT_FORMATS.CSV]: {
    label: 'CSV',
    descricao: 'Múltiplos arquivos, um por tipo de dado',
    extensao: '.csv'
  },
  [EXPORT_FORMATS.EXCEL]: {
    label: 'Excel',
    descricao: 'Planilhas com múltiplas abas formatadas',
    extensao: '.xlsx'
  },
  [EXPORT_FORMATS.PDF]: {
    label: 'PDF',
    descricao: 'Relatório profissional e portável',
    extensao: '.pdf'
  },
  [EXPORT_FORMATS.TXT]: {
    label: 'Texto',
    descricao: 'Arquivo de texto simples e legível',
    extensao: '.txt'
  }
};
