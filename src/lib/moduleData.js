import {
  LayoutDashboard, User, Compass, MessageSquare, Briefcase,
  Brain, Map, Star, TrendingUp, FolderOpen, Users,
  MessageCircle, Target, BookOpen
} from 'lucide-react';

const modules = [
  { id: 'dashboard', path: '/', label: 'Painel Inicial', icon: LayoutDashboard, shortLabel: 'Início' },
  { id: 'perfil', path: '/perfil', label: 'Mapa de Perfil', icon: User, shortLabel: 'Perfil' },
  { id: 'carreira', path: '/carreira', label: 'Direcionamento de Carreira', icon: Compass, shortLabel: 'Carreira' },
  { id: 'comunicacao', path: '/comunicacao', label: 'Comunicação Profissional', icon: MessageSquare, shortLabel: 'Comunicação' },
  { id: 'postura', path: '/postura', label: 'Postura no Trabalho', icon: Briefcase, shortLabel: 'Postura' },
  { id: 'medo', path: '/medo', label: 'Medo e Autossabotagem', icon: Brain, shortLabel: 'Medo' },
  { id: 'plano-entrada', path: '/plano-entrada', label: 'Plano de Entrada', icon: Map, shortLabel: 'Entrada' },
  { id: 'experiencia', path: '/experiencia', label: 'Sua Experiência como Vantagem', icon: Star, shortLabel: 'Experiência' },
  { id: 'crescimento', path: '/crescimento', label: 'Crescimento na Empresa', icon: TrendingUp, shortLabel: 'Crescimento' },
  { id: 'projetos', path: '/projetos', label: 'Projetos e Prática', icon: FolderOpen, shortLabel: 'Projetos' },
  { id: 'networking', path: '/networking', label: 'Networking', icon: Users, shortLabel: 'Network' },
  { id: 'entrevista', path: '/entrevista', label: 'Simulador de Entrevista', icon: MessageCircle, shortLabel: 'Entrevista' },
  { id: 'plano-acao', path: '/plano-acao', label: 'Plano de Ação Final', icon: Target, shortLabel: 'Plano' },
  { id: 'diario', path: '/diario', label: 'Diário de Desenvolvimento', icon: BookOpen, shortLabel: 'Diário' },
];

export default modules;
