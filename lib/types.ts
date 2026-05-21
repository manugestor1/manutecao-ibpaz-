export interface ServiceRequest {
  id: string
  nome: string
  telefone: string
  local: string
  categoria: string
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  descricao: string
  status: 'nao_iniciado' | 'em_andamento' | 'concluido'
  data_agendada: string | null
  horario_agendado: string | null
  created_at: string
  updated_at: string
}

export const CATEGORIAS = [
  'Eletrica',
  'Hidraulica',
  'Ar Condicionado',
  'Pintura',
  'Alvenaria',
  'Marcenaria',
  'Limpeza',
  'Jardinagem',
  'TI / Informatica',
  'Outros',
] as const

export const PRIORIDADES = [
  { value: 'baixa', label: 'Baixa', color: 'bg-slate-500' },
  { value: 'media', label: 'Media', color: 'bg-blue-500' },
  { value: 'alta', label: 'Alta', color: 'bg-orange-500' },
  { value: 'urgente', label: 'Urgente', color: 'bg-red-500' },
] as const

export const STATUS = [
  { value: 'nao_iniciado', label: 'Nao Iniciado', color: 'bg-slate-500' },
  { value: 'em_andamento', label: 'Em Andamento', color: 'bg-blue-500' },
  { value: 'concluido', label: 'Concluido', color: 'bg-green-500' },
] as const
