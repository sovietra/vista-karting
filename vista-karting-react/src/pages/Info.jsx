import { useNavigate } from 'react-router-dom'
import styles from './Info.module.css'

const sections = [
  {
    title: 'Informatie',
    text: `In 2024 organizeren wij een kartrace op onze locatie Heerlen.
In deze organizatie kunnen alleen de studenten van VISTA meedoen en tegen elkaar racen.

In deze race zullen jullie met 4 poules tegen elkaar moeten racen.
Om te winnen moeten jullie natuurlijk elkaar omhoog laten werken om zo de kampioen van karting 2024 te worden!`,
  },
  {
    title: 'Waar?',
    text: 'VISTA Karting is te bevinden op het grasveld naast het VISTA gebouw.',
  },
  {
    title: 'Prijzen',
    text: `#1 — Kan een week lang gratis bij de mees eten halen.
#2 — Krijgt een cadeaubon van €20.
#3 — Krijgt een cadeaubon van €10.`,
  },
]

export default function Info() {
  const navigate = useNavigate()

  return (
    <main className={styles.main}>
      {sections.map((s) => (
        <section key={s.title} className={styles.section}>
          <h1>{s.title}</h1>
          <p>{s.text}</p>
        </section>
      ))}
      <div className={styles.footer}>
        <button className={styles.btn} onClick={() => navigate('/')}>
          ← Terug naar Home
        </button>
      </div>
    </main>
  )
}
