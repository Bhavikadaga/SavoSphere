import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #2A1F15 0%, #4A3728 50%, #6B5040 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative ring */}
      <div style={{
        position: 'absolute', width: '600px', height: '600px',
        border: '1px solid rgba(193,96,58,0.15)', borderRadius: '50%',
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: '900px', height: '900px',
        border: '1px solid rgba(193,96,58,0.07)', borderRadius: '50%',
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ textAlign: 'center', maxWidth: '680px', zIndex: 1 }}>
        {/* Eyebrow */}
        <p style={{
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: '12px',
          fontWeight: 500,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#E8876A',
          marginBottom: '1rem',
        }}>
          Welcome to
        </p>

        {/* Logo */}
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 'clamp(3.5rem, 8vw, 6rem)',
          fontWeight: 600,
          color: '#F7F2E8',
          lineHeight: 1.05,
          marginBottom: '0.5rem',
          letterSpacing: '-0.01em',
        }}>
          Savor<span style={{ color: '#C1603A', fontStyle: 'italic' }}>Sphere</span>
        </h1>

        {/* Tagline */}
        <p style={{
          fontFamily: "'Lora', Georgia, serif",
          fontSize: '1.15rem',
          color: '#C8BBAA',
          marginBottom: '3rem',
          lineHeight: 1.65,
        }}>
          Cocktails to curries, shared from kitchens worldwide.<br />
          Discover, create, and collect recipes that move you.
        </p>

        {/* CTA Row */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/login')} style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: '15px', fontWeight: 500,
            padding: '13px 36px',
            background: '#C1603A', color: '#FDFAF4',
            border: 'none', borderRadius: '6px',
            cursor: 'pointer', letterSpacing: '0.03em',
            transition: 'all 0.18s',
          }}
            onMouseEnter={e => { e.target.style.background = '#9E4827'; e.target.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.target.style.background = '#C1603A'; e.target.style.transform = 'translateY(0)'; }}
          >
            Sign In
          </button>

          <button onClick={() => navigate('/signup')} style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: '15px', fontWeight: 500,
            padding: '13px 36px',
            background: 'transparent', color: '#F7F2E8',
            border: '1.5px solid rgba(247,242,232,0.3)',
            borderRadius: '6px', cursor: 'pointer',
            transition: 'all 0.18s',
          }}
            onMouseEnter={e => { e.target.style.background = 'rgba(247,242,232,0.08)'; e.target.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.transform = 'translateY(0)'; }}
          >
            Create Account
          </button>

          <button onClick={() => navigate('/recipes')} style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: '15px', fontWeight: 500,
            padding: '13px 36px',
            background: 'transparent', color: '#D9CDB8',
            border: '1.5px solid rgba(217,205,184,0.2)',
            borderRadius: '6px', cursor: 'pointer',
            transition: 'all 0.18s',
          }}
            onMouseEnter={e => { e.target.style.color = '#F7F2E8'; e.target.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.target.style.color = '#D9CDB8'; e.target.style.transform = 'translateY(0)'; }}
          >
            Browse Recipes →
          </button>
        </div>

        <p style={{
          marginTop: '2.5rem',
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: '13px',
          color: 'rgba(200,187,170,0.55)',
        }}>
          No account needed to browse
        </p>
      </div>
    </div>
  );
}

export default Landing;
