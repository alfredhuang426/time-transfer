import { useState } from 'react'
import './App.css'

function App() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [copiedField, setCopiedField] = useState(null)

  const startMs = startDate
    ? new Date(`${startDate}T00:00:00`).getTime()
    : null

  const endMs = endDate
    ? new Date(`${endDate}T23:59:59`).getTime()
    : null

  const handleCopy = async (value, field) => {
    if (value === null) return
    await navigator.clipboard.writeText(String(value))
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1500)
  }

  return (
    <main className="container">
      <header className="hero">
        <span className="icon">&#128337;</span>
        <h1>日期毫秒轉換器</h1>
        <p className="subtitle">選擇日期，即時取得 Unix Timestamp（毫秒）</p>
      </header>

      <div className="cards">
        <div className="card">
          <div className="card-header">
            <span className="badge start">起始</span>
            <span className="time-hint">00:00:00</span>
          </div>

          <label htmlFor="start-date">選擇起始日期</label>
          <input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <div className="result-box">
            <span className="result-label">毫秒</span>
            <output className={startMs !== null ? 'has-value' : ''}>
              {startMs !== null ? startMs : '尚未選擇'}
            </output>
            {startMs !== null && (
              <button
                className={`copy-btn ${copiedField === 'start' ? 'copied' : ''}`}
                onClick={() => handleCopy(startMs, 'start')}
              >
                {copiedField === 'start' ? '已複製 ✓' : '複製'}
              </button>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="badge end">結束</span>
            <span className="time-hint">23:59:59</span>
          </div>

          <label htmlFor="end-date">選擇結束日期</label>
          <input
            id="end-date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />

          <div className="result-box">
            <span className="result-label">毫秒</span>
            <output className={endMs !== null ? 'has-value' : ''}>
              {endMs !== null ? endMs : '尚未選擇'}
            </output>
            {endMs !== null && (
              <button
                className={`copy-btn ${copiedField === 'end' ? 'copied' : ''}`}
                onClick={() => handleCopy(endMs, 'end')}
              >
                {copiedField === 'end' ? '已複製 ✓' : '複製'}
              </button>
            )}
          </div>
        </div>
      </div>

      {startMs !== null && endMs !== null && (
        <div className="diff-bar">
          <span>區間時長</span>
          <strong>{((endMs - startMs) / 1000 / 60 / 60 / 24).toFixed(2)} 天</strong>
        </div>
      )}

      <footer>時間依照你的本機時區進行換算</footer>
    </main>
  )
}

export default App
