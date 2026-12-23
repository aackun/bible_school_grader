import { useState } from 'react'

const FIELDS = ['Student', 'Course', 'Type', 'Trimester', 'Year', 'Score']

export default function ColumnMatch({ rows }) {
  const [headers = [], ...data] = rows
  const [match, setMatch] = useState(() =>
    Object.fromEntries(FIELDS.map((f) => [
      f,
      headers.findIndex((h) => String(h).trim().toLowerCase() === f.toLowerCase()),
    ]))
  )

  const missing = FIELDS.filter((f) => match[f] === -1)

  const problems = missing.length ? [] : data.flatMap((row, i) => {
    const get = (f) => String(row[match[f]] ?? '').trim()
    const issues = FIELDS.filter((f) => !get(f)).map((f) => `${f} is empty`)
    const score = Number(get('Score'))
    if (get('Score') && !(score >= 0 && score <= 100)) issues.push('Score must be 0 to 100')
    if (get('Type') && !['exam', 'formative'].includes(get('Type').toLowerCase())) {
      issues.push('Type must be Exam or Formative')
    }
    return issues.map((text) => `Entry ${i + 1} (${get('Student') || 'no name'}): ${text}`)
  })

  return (
    <section>
      <h2>Match your columns</h2>
      {FIELDS.map((f) => (
        <p key={f}>
          <label>
            {f}:{' '}
            <select value={match[f]} onChange={(e) => setMatch({ ...match, [f]: Number(e.target.value) })}>
              <option value={-1}>Choose a column</option>
              {headers.map((h, i) => <option key={i} value={i}>{h}</option>)}
            </select>
          </label>
        </p>
      ))}

      {missing.length > 0 && <p>Still to match: {missing.join(', ')}</p>}
      {!missing.length && !problems.length && <p>✓ All {data.length} entries look good</p>}
      <ul>{problems.map((p) => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}