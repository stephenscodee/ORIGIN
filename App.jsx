import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="glass" style={{ position: 'fixed', top: 0, width: '100%', zIndex: 100, padding: '1.5rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo" style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, letterSpacing: '2px' }}>
            ORIGIN<span style={{ color: 'var(--accent-primary)' }}>.</span>
          </div>
          <div className="nav-links" style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <a href="#about">Philosophy</a>
            <a href="#architecture">Architecture</a>
            <a href="#users">Target</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="container">
          <div className="badge">Diagnostic Intelligence</div>
          <h1 className="text-gradient">Know the origin of your results.</h1>
          <p>
            Performance has a cause. Find it. ORIGIN decodes the direct connection between creative elements and commercial results.
          </p>
          <button className="btn-primary">See what you've been missing</button>
        </div>
      </header>

      {/* Stratgy Section */}
      <section id="about" className="philosophy">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <span className="feature-tag">CORE PHILOSOPHY</span>
            <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Stop guessing. Trace what works.</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
              While conventional platforms show *what happened*, ORIGIN explains *why it happened*. 
              We operate at the level before execution, transforming data into strategic understanding.
            </p>
          </div>
        </div>
      </section>

      {/* Multilayer Analysis Section */}
      <section id="architecture" className="glass" style={{ borderLeft: 'none', borderRight: 'none' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="feature-tag">FUNCTIONAL ARCHITECTURE</span>
            <h2 style={{ fontSize: '2.5rem' }}>The Multilayer Analysis System</h2>
          </div>
          <div className="grid">
            <div className="card glass">
              <span className="feature-tag">01</span>
              <h3>Narrative Layer</h3>
              <p>Identifies the central angle, persuasive frameworks, and emotional resonance of your message.</p>
            </div>
            <div className="card glass">
              <span className="feature-tag">02</span>
              <h3>Audience Layer</h3>
              <p>Maps motivations, conversion barriers, and the level of market sophistication in real-time.</p>
            </div>
            <div className="card glass">
              <span className="feature-tag">03</span>
              <h3>Results Layer</h3>
              <p>Connects engagement and conversion patterns with specific message components to find causality.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="value-props">
        <div className="container">
          <div className="grid">
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Causal Creative Intelligence</h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Identify exactly which creative component generated impact, moving beyond superficial correlations to true causal patterns.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Early Fatigue Signals</h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Detect audience weariness before your KPIs deteriorate, giving you a predictive window of action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Understanding */}
      <section style={{ backgroundColor: 'var(--bg-elevated)', padding: '8rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Unlock the logic of your performance.</h2>
          <button className="btn-primary" style={{ background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--accent-primary)' }}>
            Request Access to Diagnosis
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--border-light)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
          <div>© 2026 ORIGIN Intelligence. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
