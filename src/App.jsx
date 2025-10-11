import { useState } from 'react'
import './App.css'

function FormulaireInscription() {
  const [form, setForm] = useState({ nom: '', email: '', age: '' })
  const [submitted, setSubmitted] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // simple validation: ensure fields not empty
    setSubmitted({ ...form })
  }

  function handleReset() {
    setForm({ nom: '', email: '', age: '' })
    setSubmitted(null)
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20, maxWidth: 560, margin: '40px auto' }}>
      <h1 style={{ textAlign: 'center' }}>Exercice 1 — Formulaire d'inscription</h1>

      <form onSubmit={handleSubmit} style={{ background: 'white', padding: 18, borderRadius: 8, boxShadow: '0 6px 20px rgba(0,0,0,0.06)', color: '#111' }}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Nom</label>
          <input
            name="nom"
            type="text"
            value={form.nom}
            onChange={handleChange}
            placeholder="Votre nom"
            required
            style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid #ddd', color: '#111', background: 'white' }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid #ddd', color: '#111', background: 'white' }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Âge</label>
          <input
            name="age"
            type="number"
            min="0"
            value={form.age}
            onChange={handleChange}
            placeholder="Votre âge"
            required
            style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid #ddd', color: '#111', background: 'white' }}
          />
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit" style={{ padding: '8px 12px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: 6 }}>Envoyer</button>
          <button type="button" onClick={handleReset} style={{ padding: '8px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: 6 }}>Réinitialiser</button>
        </div>
      </form>

      {submitted && (
        <div style={{ marginTop: 18, background: 'white', padding: 14, borderRadius: 8, boxShadow: '0 6px 16px rgba(0,0,0,0.05)', color: '#111' }}>
          <h3>Valeurs soumises</h3>
          <div>Nom : <strong>{submitted.nom}</strong></div>
          <div>Email : <strong>{submitted.email}</strong></div>
          <div>Âge : <strong>{submitted.age}</strong></div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return <FormulaireInscription />
}
