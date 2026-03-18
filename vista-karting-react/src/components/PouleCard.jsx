import styles from './PouleCard.module.css'

export default function PouleCard({ poule }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{poule.naam}</h2>
      <p className={styles.desc}>{poule.beschrijving}</p>
      <div className={styles.details}>
        <p><strong>Datum:</strong> {poule.datum}</p>
        <p><strong>Tijd:</strong> {poule.tijd}</p>
      </div>
      <div className={styles.teams}>
        <div className={styles.teamBox}>
          <strong>Groep A</strong>
          <ul>
            {poule.teams.groepA.map((naam, i) => (
              <li key={i}>{naam}</li>
            ))}
          </ul>
        </div>
        <div className={styles.teamBox}>
          <strong>Groep B</strong>
          <ul>
            {poule.teams.groepB.map((naam, i) => (
              <li key={i}>{naam}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
