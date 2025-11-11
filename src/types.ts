export type ID = number

export interface Person {
  id: ID
  firstName: string
  lastName?: string | null
  birthYear?: number | null
  deathYear?: number | null
}

export interface Relation {
  id: ID
  parent: Person
  child: Person
}

export interface CousinResult {
  degree: number | null
  removed: number | null
  commonAncestorId: number | null
  label: string
}

export interface ChecklistItem {
  id: string
  title: string
  code: string
  status: 'done' | 'next' | 'todo'
  note?: string | null
}

export interface ChecklistResponse {
  total: number
  done: number
  progress: number
  items: ChecklistItem[]
}

export interface InfoResponse {
  name: string
  version: string
  description: string
  status: string
  timestamp: string
  endpoints: Record<string, string>
}
