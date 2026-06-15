export type Despertar = 'Shikai' | 'Bankai' | 'Resurrección' | 'Schrift';

export interface LiberacaoAlma {
  id: string;
  usuario: string;
  nome_liberacao: string;
  tipo_despertar: Despertar;
  comando_ativacao: string;
  habilidade_suprema: string;
  created_at?: string;
}
