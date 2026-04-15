import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { login } from "../services/api";

function Login() {
  const navigate = useNavigate();
  const { login: contextLogin } = useContext(AuthContext);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await login(formData);
      contextLogin(response.user, response.token);
      navigate("/recipes");
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F7F2E8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 onClick={() => navigate('/')} style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: '2rem', fontWeight: 600,
            color: '#4A3728', cursor: 'pointer', marginBottom: '6px',
          }}>
            Savor<span style={{ color: '#C1603A', fontStyle: 'italic' }}>Sphere</span>
          </h1>
          <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', color: '#7A6A5A' }}>
            Sign in to your kitchen
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: '#FDFAF4', border: '1px solid #E0D8CC',
          borderRadius: '16px', padding: '2rem',
          boxShadow: '0 4px 20px rgba(42,31,21,0.10)',
        }}>
          {error && (
            <div style={{
              background: '#fde3de', color: '#8b2c1a',
              borderLeft: '3px solid #a83228',
              padding: '10px 14px', borderRadius: '6px',
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: '14px', marginBottom: '1.25rem',
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.1rem' }}>
              <label style={{
                display: 'block', fontFamily: "'Source Sans 3', sans-serif",
                fontSize: '12px', fontWeight: 500,
                textTransform: 'uppercase', letterSpacing: '0.07em',
                color: '#6B5040', marginBottom: '6px',
              }}>Email</label>
              <input
                type="email" name="email"
                placeholder="you@example.com"
                value={formData.email} onChange={handleChange} required
                style={{
                  width: '100%', padding: '10px 14px',
                  border: '1.5px solid #C8BBAA', borderRadius: '6px',
                  background: '#FDFAF4', color: '#2A1F15',
                  fontFamily: "'Lora', Georgia, serif", fontSize: '15px',
                  outline: 'none', transition: 'border-color 0.15s',
                }}
                onFocus={e => e.target.style.borderColor = '#C1603A'}
                onBlur={e => e.target.style.borderColor = '#C8BBAA'}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block', fontFamily: "'Source Sans 3', sans-serif",
                fontSize: '12px', fontWeight: 500,
                textTransform: 'uppercase', letterSpacing: '0.07em',
                color: '#6B5040', marginBottom: '6px',
              }}>Password</label>
              <input
                type="password" name="password"
                placeholder="••••••••"
                value={formData.password} onChange={handleChange} required
                style={{
                  width: '100%', padding: '10px 14px',
                  border: '1.5px solid #C8BBAA', borderRadius: '6px',
                  background: '#FDFAF4', color: '#2A1F15',
                  fontFamily: "'Lora', Georgia, serif", fontSize: '15px',
                  outline: 'none', transition: 'border-color 0.15s',
                }}
                onFocus={e => e.target.style.borderColor = '#C1603A'}
                onBlur={e => e.target.style.borderColor = '#C8BBAA'}
              />
            </div>

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '12px',
              background: loading ? '#9C7B62' : '#C1603A',
              color: '#FDFAF4', border: 'none', borderRadius: '6px',
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: '15px', fontWeight: 500,
              cursor: loading ? 'not-allowed' : 'pointer',
              letterSpacing: '0.03em', transition: 'background 0.18s',
            }}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>

        <p style={{
          textAlign: 'center', marginTop: '1.25rem',
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: '14px', color: '#7A6A5A',
        }}>
          Don't have an account?{' '}
          <span onClick={() => navigate('/signup')} style={{
            color: '#C1603A', cursor: 'pointer', fontWeight: 500,
          }}>
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
