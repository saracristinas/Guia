import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { setModuleProgress } from '@/lib/progressStore';
import modules from '@/lib/moduleData';

export function useScrollProgress() {
  const location = useLocation();

  useEffect(() => {
    // Encontrar o módulo atual
    const moduloAtual = modules.find(m => m.path === location.pathname);
    if (!moduloAtual) return;

    let concludido = false;

    const handleScroll = () => {
      // Se já foi concluído, não precisa verificar novamente
      if (concludido) return;

      // Calcular porcentagem de scroll
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      // Marcar como concluído quando chegar a 90% da página
      if (scrollPercent >= 90) {
        // Verificar se já está marcado como concluído
        const progress = JSON.parse(localStorage.getItem('direcionamento_progress') || '{}');
        if (!progress[moduloAtual.id]?.concluido) {
          setModuleProgress(moduloAtual.id, { 
            concluido: true, 
            completadoEm: Date.now() 
          });
          
          // Mostrar feedback visual
          mostrarNotificacaoConcluid(moduloAtual.label);
          concludido = true;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);
}

function mostrarNotificacaoConcluid(nomeModulo) {
  // Criar elemento de notificação
  const notificacao = document.createElement('div');
  notificacao.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300 z-50';
  notificacao.innerHTML = `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
    </svg>
    <span class="font-medium">Seção concluída: ${nomeModulo}</span>
  `;
  
  document.body.appendChild(notificacao);
  
  // Remover após 4 segundos
  setTimeout(() => {
    notificacao.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => notificacao.remove(), 300);
  }, 4000);
}
