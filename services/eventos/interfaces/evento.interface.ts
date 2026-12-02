export interface Evento {
  id: number | string;
  slug?: string;
  titulo?: string;
  title?: string;
  descricao?: string;
  description?: string;
  descricaoResumida?: string;
  shortDescription?: string;
  resumo?: string;
  imagem?: string;
  apoioInstitucionalNome?: string;
  apoioInstitucionalLogo?: string;
  apoioInstitucionalUrl?: string;
  apoiosInstitucionais?: EventoApoioInstitucional[];
  image?: string;
  cover?: string;
  local?: string;
  location?: string;
  dataEvento?: string;
  dataInicio?: string;
  dataFim?: string;
  inicioInscricoes?: string;
  fimInscricoes?: string;
  limiteInscricoes?: number | null;
  inscricoesAbertas?: boolean;
}

export interface EventoApoioInstitucional {
  id?: number;
  nome: string;
  logo?: string;
  url?: string;
  ordem?: number;
}

export interface EventosResponse {
  content: Evento[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  empty?: boolean;
}
