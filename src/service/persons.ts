import { api } from '../api/client'
import type { Person } from '../types'

export const Persons = {
  list: () => api.get<Person[]>('/api/persons'),
  create: (p: Partial<Person>) => api.post<Person>('/api/persons', p),
  parents: (id: number) => api.get<Person[]>(`/api/persons/${id}/parents`),
  children: (id: number) => api.get<Person[]>(`/api/persons/${id}/children`),
  ancestors: (id: number, depth=4) => api.get<Person[]>(`/api/persons/${id}/ancestors?depth=${depth}`),
  descendants: (id: number, depth=4) => api.get<Person[]>(`/api/persons/${id}/descendants?depth=${depth}`),
}
