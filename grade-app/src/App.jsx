import { useState } from 'react'
import * as XLSX from 'xlsx'
import ColumnMatch from './ColumnMatch'

export default function App() {
  const [sheets, setSheets] = useState([])
  const [active, setActive] = useState(0)
  const [error, setError] = useState('')

  async function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    setError('')
    setSheets([])
    setActive(0)
    
    try {
      const workbook = XLSX.read(await file.arrayBuffer())
      setSheets(workbook.SheetNames.map((name) => ({
        name,
        rows: XLSX.utils.sheet_to_json(workbook.Sheets[name], {
          header: 1, defval: '', blankrows: false, raw: false,
        }),
      })))
    } catch {
      setError('Sorry, that file could not be read. Please choose an Excel file.')
    }
  }

  const rows = sheets[active]?.rows ?? []

  return (
    <main>
      <h1>Import Grades</h1>
      <label>
        Choose your Excel file:{' '}
        <input type="file" accept=".xls,.xlsx" onChange={handleFile} />
      </label>
      {error && <p role= "alert">{error}</p>}

      {sheets.map((sheet, i) => (
        <button key={sheet.name} onClick={() => setActive(i)} disabled={i === active}>
          {sheet.name}
        </button>
      ))}

      {sheets[active] && <ColumnMatch key={sheets[active].name} rows={rows} />}
      <table>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => <td key={c}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}