import { api } from '../api/client'
import type { InfoResponse, ChecklistResponse } from '../types'

export const Meta = {
  info: () => api.get<InfoResponse>('/api/info'),
  checklist: () => api.get<ChecklistResponse>('/api/checklist'),
}
