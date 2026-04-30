export interface Artigo {
  id: string;
  titulo: string;
  autores: string | null;
  journal: string | null;
  ano: number | null;
  categoria: 'dor_coluna' | 'fertilidade' | 'performance' | 'medicina_chinesa' | 'neurociencia' | null;
  resumo: string | null;
  doi_link: string | null;
  pdf_url: string | null;
  criado_em: string;
  publicado: boolean;
}

export const CATEGORIAS_MAP: Record<string, string> = {
  dor_coluna: "Dor e coluna",
  fertilidade: "Fertilidade e saúde da mulher",
  performance: "Performance e atletas",
  medicina_chinesa: "Medicina Chinesa",
  neurociencia: "Acupuntura e neurociência",
};

export const CATEGORIAS_OPTIONS = Object.entries(CATEGORIAS_MAP).map(([value, label]) => ({
  value,
  label,
}));
