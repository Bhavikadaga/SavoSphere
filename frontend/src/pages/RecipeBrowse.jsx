import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getAllRecipes } from "../services/api";

const CATEGORIES = ['All', 'Drinks', 'Snacks', 'Main Course', 'Desert', 'Sabzi'];

const difficultyBadge = (d) => {
  const map = { Easy: '#ddf0d6/#2e6b22', Medium: '#fef2db/#7d5a0e', Hard: '#fde3de/#8b2c1a' };
  const [bg, color] = (map[d] || '#ede5d4/#4a3728').split('/');
  return (
    <span style={{
      background: bg, color,
      fontFamily: "'Source Sans 3', sans-serif",
      fontSize: '11px', fontWeight: 500,
      textTransform: 'uppercase', letterSpacing: '0.05em',
      padding: '3px 9px', borderRadius: '20px',
    }}>{d}</span>
  );
};

function RecipeBrowse() {
  const [recipes, setRecipes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    getAllRecipes()
      .then(data => setRecipes(data.recipes))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // BUG FIX: use filterRecipes instead of recipes in the render
  const filterRecipes = selectedCategory === 'All'
    ? recipes
    : recipes.filter(r => r.category === selectedCategory);

  return (
    <div style={{ minHeight: '100vh', background: '#F7F2E8' }}>
      {/* Navbar */}
      <nav style={{
        background: '#4A3728', padding: '0 2rem',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: '64px',
        position: 'sticky', top: 0, zIndex: 100,
        borderBottom: '3px solid #C1603A',
      }}>
        <span onClick={() => navigate('/')} style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: '1.5rem', fontWeight: 600,
          color: '#F7F2E8', cursor: 'pointer',
        }}>
          Savor<span style={{ color: '#E8876A', fontStyle: 'italic' }}>Sphere</span>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {user ? (
            <>
              <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', color: '#D9CDB8' }}>
                {user.name}
              </span>
              <button onClick={() => navigate('/create-recipe')} style={{
                fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px', fontWeight: 500,
                padding: '8px 18px', background: '#C1603A', color: '#FDFAF4',
                border: 'none', borderRadius: '6px', cursor: 'pointer',
              }}>
                + New Recipe
              </button>
              <button onClick={logout} style={{
                fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px',
                padding: '8px 16px', background: 'transparent', color: '#D9CDB8',
                border: '1px solid rgba(217,205,184,0.3)', borderRadius: '6px', cursor: 'pointer',
              }}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} style={{
                fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px',
                padding: '8px 16px', background: 'transparent', color: '#D9CDB8',
                border: '1px solid rgba(217,205,184,0.3)', borderRadius: '6px', cursor: 'pointer',
              }}>Sign In</button>
              <button onClick={() => navigate('/signup')} style={{
                fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px', fontWeight: 500,
                padding: '8px 16px', background: '#C1603A', color: '#FDFAF4',
                border: 'none', borderRadius: '6px', cursor: 'pointer',
              }}>Sign Up</button>
            </>
          )}
        </div>
      </nav>

      {/* Hero strip */}
      <div style={{
        background: 'linear-gradient(135deg, #4A3728 0%, #6B5040 100%)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: '2rem', color: '#F7F2E8', marginBottom: '6px',
        }}>
          All Recipes
        </h2>
        <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', color: '#D9CDB8' }}>
          {recipes.length} recipes from our community
        </p>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* Category filter — BUG FIX: now actually rendered and wired up */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px',
              padding: '7px 18px', borderRadius: '20px', cursor: 'pointer',
              border: '1.5px solid',
              borderColor: selectedCategory === cat ? '#C1603A' : '#C8BBAA',
              background: selectedCategory === cat ? '#C1603A' : '#FDFAF4',
              color: selectedCategory === cat ? '#FDFAF4' : '#7A6A5A',
              transition: 'all 0.15s',
            }}>{cat}</button>
          ))}
        </div>

        {/* Grid — BUG FIX: uses filterRecipes */}
        {loading ? (
          <p style={{ fontFamily: "'Source Sans 3', sans-serif", color: '#7A6A5A', textAlign: 'center', padding: '3rem' }}>
            Loading recipes…
          </p>
        ) : filterRecipes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.3rem', color: '#6B5040', marginBottom: '8px' }}>
              No recipes here yet.
            </p>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', color: '#9C7B62' }}>
              {user ? 'Be the first to add one!' : 'Sign up and share yours!'}
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}>
            {filterRecipes.map(recipe => (
              <div key={recipe._id} onClick={() => navigate(`/recipe/${recipe._id}`)}
                style={{
                  background: '#FDFAF4', border: '1px solid #E0D8CC',
                  borderRadius: '14px', overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(42,31,21,0.08)',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(42,31,21,0.14)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(42,31,21,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {recipe.image ? (
                  <img src={recipe.image} alt={recipe.title}
                    style={{ width: '100%', height: '170px', objectFit: 'cover' }} />
                ) : (
                  <div style={{
                    width: '100%', height: '170px',
                    background: 'linear-gradient(135deg, #EDE5D4, #D9CDB8)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2.5rem',
                  }}>🍲</div>
                )}
                <div style={{ padding: '1rem 1.1rem 1.1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.05rem', color: '#4A3728',
                      lineHeight: 1.3, flex: 1, marginRight: '8px',
                    }}>{recipe.title}</h3>
                    {difficultyBadge(recipe.difficulty)}
                  </div>
                  <p style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: '13px', color: '#7A6A5A', marginBottom: '10px',
                    display: '-webkit-box', WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical', overflow: 'hidden',
                  }}>{recipe.description}</p>
                  <div style={{
                    display: 'flex', gap: '12px', flexWrap: 'wrap',
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: '12px', color: '#9C7B62',
                  }}>
                    <span>🏷 {recipe.category}</span>
                    <span>⏱ {recipe.cookingtime}</span>
                    <span>👤 {recipe.createdBy?.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeBrowse;
