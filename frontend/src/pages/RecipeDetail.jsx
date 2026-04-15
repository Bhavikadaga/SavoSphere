import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // BUG FIX: removed unused useFetcher
import { AuthContext } from '../context/AuthContext';
import { getRecipeById, deleteRecipe } from '../services/api';

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '1.75rem' }}>
    <h3 style={{
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '1.2rem', color: '#4A3728',
      borderBottom: '1px solid #E0D8CC',
      paddingBottom: '8px', marginBottom: '12px',
    }}>{title}</h3>
    {children}
  </div>
);

function RecipeDetail() {
  const { id } = useParams();
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    getRecipeById(id)
      .then(data => setRecipe(data.recipe))
      .catch(err => console.error('Error fetching recipe:', err));
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Delete this recipe? This cannot be undone.')) {
      try {
        await deleteRecipe(id, token);
        navigate('/recipes');
      } catch {
        alert('Failed to delete recipe.');
      }
    }
  };

  if (!recipe) return (
    <div style={{
      minHeight: '100vh', background: '#F7F2E8',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", color: '#9C7B62' }}>Loading…</p>
    </div>
  );

  const isOwner = user && user.id === recipe.createdBy._id;

  const diffColor = { Easy: ['#ddf0d6', '#2e6b22'], Medium: ['#fef2db', '#7d5a0e'], Hard: ['#fde3de', '#8b2c1a'] };
  const [diffBg, diffText] = diffColor[recipe.difficulty] || ['#ede5d4', '#4a3728'];

  const IngredientList = ({ items }) => (
    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {items.map((item, i) => (
        <li key={i} style={{
          background: '#EDE5D4', color: '#4A3728',
          fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px',
          padding: '5px 12px', borderRadius: '20px', border: '1px solid #D9CDB8',
        }}>{item}</li>
      ))}
    </ul>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#F7F2E8' }}>
      {/* Navbar */}
      <nav style={{
        background: '#4A3728', padding: '0 2rem',
        display: 'flex', alignItems: 'center', height: '64px',
        borderBottom: '3px solid #C1603A',
      }}>
        <span onClick={() => navigate('/')} style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: '1.5rem', fontWeight: 600,
          color: '#F7F2E8', cursor: 'pointer',
        }}>
          Savor<span style={{ color: '#E8876A', fontStyle: 'italic' }}>Sphere</span>
        </span>
      </nav>

      {/* Hero image */}
      {recipe.image && (
        <div style={{ width: '100%', height: '340px', overflow: 'hidden', position: 'relative' }}>
          <img src={recipe.image} alt={recipe.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(42,31,21,0.7) 0%, transparent 60%)',
          }} />
          <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
            <h1 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', color: '#F7F2E8',
              textShadow: '0 2px 8px rgba(0,0,0,0.3)', marginBottom: '8px',
            }}>{recipe.title}</h1>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{
                background: diffBg, color: diffText,
                fontFamily: "'Source Sans 3', sans-serif", fontSize: '12px',
                fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em',
                padding: '4px 12px', borderRadius: '20px',
              }}>{recipe.difficulty}</span>
              <span style={{
                fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px',
                color: '#D9CDB8',
              }}>by {recipe.createdBy.name}</span>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* Back */}
        <button onClick={() => navigate('/recipes')} style={{
          fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px',
          background: 'transparent', color: '#9C7B62',
          border: 'none', cursor: 'pointer', padding: '0 0 1.5rem',
          display: 'flex', alignItems: 'center', gap: '4px',
        }}>
          ← Back to recipes
        </button>

        {/* No image? Show title here */}
        {!recipe.image && (
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: '2rem', color: '#4A3728', marginBottom: '1rem',
          }}>{recipe.title}</h1>
        )}

        {/* Meta strip */}
        <div style={{
          background: '#FDFAF4', border: '1px solid #E0D8CC',
          borderRadius: '10px', padding: '1rem 1.25rem',
          display: 'flex', gap: '1.5rem', flexWrap: 'wrap',
          marginBottom: '2rem',
          fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', color: '#6B5040',
        }}>
          <span>🏷 <strong>Category:</strong> {recipe.category}</span>
          <span>⏱ <strong>Time:</strong> {recipe.cookingtime}</span>
          <span>🎯 <strong>Difficulty:</strong> {recipe.difficulty}</span>
          <span>👤 <strong>By:</strong> {recipe.createdBy.name}</span>
        </div>

        {/* Description */}
        <Section title="About this recipe">
          <p style={{ fontFamily: "'Lora', Georgia, serif", fontSize: '15px', color: '#4A3728', lineHeight: 1.75 }}>
            {recipe.description}
          </p>
        </Section>

        {/* Ingredients — all 3 BUG FIXES applied */}
        <Section title="Ingredients">
          {recipe.ingredients.veggies?.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#9C7B62', marginBottom: '8px' }}>
                Veggies
              </p>
              {/* BUG FIX: was rendering "index" literal, now renders {item} */}
              <IngredientList items={recipe.ingredients.veggies} />
            </div>
          )}
          {recipe.ingredients.spices?.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#9C7B62', marginBottom: '8px' }}>
                Spices
              </p>
              <IngredientList items={recipe.ingredients.spices} />
            </div>
          )}
          {recipe.ingredients.dairy?.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#9C7B62', marginBottom: '8px' }}>
                Dairy
              </p>
              <IngredientList items={recipe.ingredients.dairy} />
            </div>
          )}
          {recipe.ingredients.other?.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#9C7B62', marginBottom: '8px' }}>
                Other
              </p>
              {/* BUG FIX: was using {} without return — now uses IngredientList component */}
              <IngredientList items={recipe.ingredients.other} />
            </div>
          )}
        </Section>

        {/* Instructions */}
        <Section title="Instructions">
          <p style={{ fontFamily: "'Lora', Georgia, serif", fontSize: '15px', color: '#2A1F15', lineHeight: 1.9, whiteSpace: 'pre-wrap' }}>
            {recipe.instruction}
          </p>
        </Section>

        {/* Owner actions */}
        {isOwner && (
          <div style={{
            marginTop: '2rem', paddingTop: '1.5rem',
            borderTop: '1px solid #E0D8CC',
            display: 'flex', gap: '12px',
          }}>
            <button onClick={() => navigate(`/edit-recipe/${recipe._id}`)} style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', fontWeight: 500,
              padding: '10px 24px', background: '#6B7A3E', color: '#FDFAF4',
              border: 'none', borderRadius: '6px', cursor: 'pointer',
            }}>
              Edit Recipe
            </button>
            <button onClick={handleDelete} style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', fontWeight: 500,
              padding: '10px 24px', background: '#a83228', color: '#FDFAF4',
              border: 'none', borderRadius: '6px', cursor: 'pointer',
            }}>
              Delete Recipe
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeDetail;
