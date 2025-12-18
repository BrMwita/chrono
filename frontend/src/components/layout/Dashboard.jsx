
import React from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <div style={{ 
      padding: '2rem', 
      maxWidth: '1200px', 
      margin: '0 auto',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      color: '#f8fafc'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌿 Chrono-Culinary Garden 🎵</h1>
        <p style={{ fontSize: '1.2rem', color: '#94a3b8', marginBottom: '2rem' }}>
          Where history meets flavor, sound meets collaboration, and plants evolve with your journey
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/kitchen" style={{
            padding: '1rem 2rem',
            background: '#10b981',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>⏳</span>
            <span>Time-Traveling Kitchen</span>
          </Link>
          <Link to="/sound" style={{
            padding: '1rem 2rem',
            background: '#8b5cf6',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>🎵</span>
            <span>Global Sound Canvas</span>
          </Link>
          <Link to="/plant" style={{
            padding: '1rem 2rem',
            background: '#f59e0b',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>🌿</span>
            <span>Symbiotic Pet Plant</span>
          </Link>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '3rem'
      }}>
        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          borderRadius: '12px',
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>⏳</span>
            <span>Time-Traveling Kitchen</span>
          </h3>
          <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
            Cook historical recipes from any era. Generate AI-powered recipes based on historical periods.
          </p>
          <Link to="/kitchen" style={{
            padding: '0.75rem 1.5rem',
            background: 'transparent',
            color: '#10b981',
            border: '1px solid #10b981',
            borderRadius: '6px',
            textDecoration: 'none',
            display: 'inline-block'
          }}>
            Explore Kitchen
          </Link>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          borderRadius: '12px',
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>🎵</span>
            <span>Global Sound Canvas</span>
          </h3>
          <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
            Collaboratively create ambient soundscapes. Each user adds a sound particle to the evolving audio painting.
          </p>
          <Link to="/sound" style={{
            padding: '0.75rem 1.5rem',
            background: 'transparent',
            color: '#8b5cf6',
            border: '1px solid #8b5cf6',
            borderRadius: '6px',
            textDecoration: 'none',
            display: 'inline-block'
          }}>
            Join Soundscape
          </Link>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          borderRadius: '12px',
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>🌿</span>
            <span>Symbiotic Pet Plant</span>
          </h3>
          <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
            Grow a virtual plant that evolves based on your cooking and the global soundscape.
          </p>
          <Link to="/plant" style={{
            padding: '0.75rem 1.5rem',
            background: 'transparent',
            color: '#f59e0b',
            border: '1px solid #f59e0b',
            borderRadius: '6px',
            textDecoration: 'none',
            display: 'inline-block'
          }}>
            Care for Plant
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
