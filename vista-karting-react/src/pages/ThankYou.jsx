import { useNavigate } from 'react-router-dom'
import styles from './ThankYou.module.css'

export default function ThankYou() {
  const navigate = useNavigate()

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1>Het inschrijven is gelukt! 🎉</h1>
        <hr />
        <p>Bedankt voor je inschrijving. Bekijk hieronder de poules!</p>
        <button className={styles.btn} onClick={() => navigate('/poules')}>
          Bekijk Poules
        </button>
      </div>
    </main>
  )
}
