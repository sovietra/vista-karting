import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Register.module.css'

const API = 'http://localhost:5000/api'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nummer: '',
    voornaam: '',
    tussenvoegsel: '',
    achternaam: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API}/registration`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Er is iets misgegaan.')
      navigate('/bedankt')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.outer}>
        <h1>Inschrijven!</h1>
        <div className={styles.inner}>
          <h2>Schrijf je in</h2>
          <p>Schrijf je in en doe mee!</p>
          <hr />
          <form onSubmit={handleSubmit}>
            <label htmlFor="nummer">Student Nummer</label>
            <input
              id="nummer"
              name="nummer"
              type="text"
              placeholder="Je studentnummer"
              value={form.nummer}
              onChange={handleChange}
              required
            />

            <label htmlFor="voornaam">Voornaam</label>
            <input
              id="voornaam"
              name="voornaam"
              type="text"
              placeholder="Voornaam"
              value={form.voornaam}
              onChange={handleChange}
              required
            />

            <label htmlFor="tussenvoegsel">Tussenvoegsel</label>
            <input
              id="tussenvoegsel"
              name="tussenvoegsel"
              type="text"
              placeholder="Tussenvoegsel (optioneel)"
              value={form.tussenvoegsel}
              onChange={handleChange}
            />

            <label htmlFor="achternaam">Achternaam</label>
            <input
              id="achternaam"
              name="achternaam"
              type="text"
              placeholder="Achternaam"
              value={form.achternaam}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">E-mailadres</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Je e-mailadres"
              value={form.email}
              onChange={handleChange}
              required
            />

            <hr />
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? 'Bezig...' : 'Registreer'}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
