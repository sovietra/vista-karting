import { useState } from 'react'
import styles from './Contact.module.css'

const API = 'http://localhost:5000/api'

export default function Contact() {
  const [form, setForm] = useState({
    naam: '',
    email: '',
    telefoon: '',
    onderwerp: '',
    bericht: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Er is iets misgegaan.')
      setSuccess(true)
      setForm({ naam: '', email: '', telefoon: '', onderwerp: '', bericht: '' })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>
      <section className={styles.section}>
        <h2 className={styles.heading}>
          Contact <span>Ons!</span>
        </h2>

        {success && (
          <p className={styles.success}>Bericht verzonden! We nemen zo snel mogelijk contact met je op.</p>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.row}>
            <input
              name="naam"
              type="text"
              placeholder="Volledige naam"
              value={form.naam}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="E-mailadres"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.row}>
            <input
              name="telefoon"
              type="tel"
              placeholder="Telefoonnummer"
              value={form.telefoon}
              onChange={handleChange}
            />
            <input
              name="onderwerp"
              type="text"
              placeholder="Onderwerp"
              value={form.onderwerp}
              onChange={handleChange}
              required
            />
          </div>
          <textarea
            name="bericht"
            rows={8}
            placeholder="Uw bericht"
            value={form.bericht}
            onChange={handleChange}
            required
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Versturen...' : 'Verstuur bericht'}
          </button>
        </form>
      </section>
    </main>
  )
}
