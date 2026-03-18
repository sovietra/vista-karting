import { useNavigate } from 'react-router-dom'
import styles from './Home.module.css'

export default function Home() {
  const navigate = useNavigate()

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1>Vista Kartrace 2024</h1>
        <hr />
        <p>Wil jij meedoen met het vetste kart evenement van dit jaar?</p>
        <p className={styles.sub}>Schrijf je dan nu in!</p>
        <button className={styles.btn} onClick={() => navigate('/inschrijven')}>
          Schrijf je in!
        </button>
      </div>

      <div className={styles.card}>
        <h2>Een kart race, op Vista?</h2>
        <hr />
        <p>
          Dit jaar organizeren wij een Kartrace op onze locatie in Heerlen.
          Deze zal alleen beschikbaar zijn voor onze eigen studenten.
        </p>
        <br />
        <p>
          Jullie zullen in poules van 4 tegen elkaar gaan racen en de winnaren
          van de poules zullen zichzelf omhoog werken richting de finale om zo
          kampioen karting 2024 te worden!
        </p>
        <button className={styles.btn} onClick={() => navigate('/info')}>
          Meer informatie!
        </button>
      </div>
    </main>
  )
}
