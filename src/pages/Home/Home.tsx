import { useEffect, useState } from 'react'
import { Container, Section, Title, List, Progress } from './styles'
import type { InfoResponse, ChecklistResponse, Person } from '../../types'
import { Meta } from '../../service/meta'
import { Persons } from '../../service/persons'

export default function Home() {
  const [info, setInfo]   = useState<InfoResponse | null>(null)
  const [check, setCheck] = useState<ChecklistResponse | null>(null)
  const [people, setPeople] = useState<Person[]>([])
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try {
        const [i, c, p] = await Promise.all([
          Meta.info(),
          Meta.checklist(),
          Persons.list()
        ])
        setInfo(i); setCheck(c); setPeople(p)
      } catch (e: any) {
        setErr(e.message ?? 'Fehler beim Laden')
      }
    })()
  }, [])

  return (
    <Container>
      <Title>Genesis Frontend</Title>
      {err && <div style={{ color: '#ff6b6b' }}>⚠ {err}</div>}

      <Section>
        <h3>📡 Backend-Info</h3>
        <pre>{info ? JSON.stringify(info, null, 2) : 'Lade…'}</pre>
      </Section>

      <Section>
        <h3>✅ Projekt-Checkliste</h3>
        {check ? (
          <>
            <Progress><div style={{ width: `${check.progress}%` }} /></Progress>
            <small>{check.done}/{check.total} erledigt ({check.progress}%)</small>
            <List>
              {check.items.map(it => (
                <li key={it.id}>
                  {it.status === 'done' ? '✅' : it.status === 'next' ? '🟧' : '⬜'}{' '}
                  <strong>{it.code}</strong> — {it.title}{it.note ? ` — ${it.note}` : ''}
                </li>
              ))}
            </List>
          </>
        ) : 'Lade…'}
      </Section>

      <Section>
        <h3>👤 Personen</h3>
        {people.length ? (
          <List>
            {people.map(p => (
              <li key={p.id}>{p.firstName} {p.lastName ?? ''} {p.birthYear ? `(${p.birthYear})` : ''}</li>
            ))}
          </List>
        ) : 'Keine Personen (oder lade)…'}
      </Section>
    </Container>
  )
}
