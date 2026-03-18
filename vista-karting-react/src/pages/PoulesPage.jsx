import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PouleCard from '../components/PouleCard'
import styles from './PoulesPage.module.css'

const API = 'http://localhost:5000/api'

export default function PoulesPage({ dag, prevPath, nextPath }) {
  const navigate = useNavigate()
  const [poules, setPoules] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API}/poules?dag=${dag}`)
      .then(r => {
        if (!r.ok) throw new Error('Kon poules niet laden.')
        return r.json()
      })
      .then(data => setPoules(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [dag])

  const dagLabel = dag === 1 ? 'Dag 1' : dag === 2 ? 'Dag 2' : 'Finale'

  return (
    <main className={styles.main}>
      <div className={styles.titleBadge}>{dagLabel}</div>

      <div className={styles.navRow}>
        {prevPath && (
          <button className={styles.navBtn} onClick={() => navigate(prevPath)}>
            ← Vorige
          </button>
        )}
        <span className={styles.spacer} />
        {nextPath && (
          <button className={styles.navBtn} onClick={() => navigate(nextPath)}>
            Volgende →
          </button>
        )}
      </div>

      {loading && <p className={styles.msg}>Laden...</p>}
      {error && <p className={styles.msg}>{error}</p>}

      {!loading && !error && (
        <div className={styles.poulesContainer}>
          {poules.map((p, i) => (
            <PouleCard key={i} poule={p} />
          ))}
        </div>
      )}
    </main>
  )
}
