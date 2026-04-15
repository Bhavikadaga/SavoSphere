import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { createRecipe } from '../services/api';

const inputStyle = {
  width: '100%', padding: '10px 14px',
  border: '1.5px solid #C8BBAA', borderRadius: '6px',
  background: '#FDFAF4', color: '#2A1F15',
  fontFamily: "'Lora', Georgia, serif", fontSize: '15px',
  outline: 'none', transition: 'border-color 0.15s',
  boxSizing: 'border-box',
};
const labelStyle = {
  display: 'block', fontFamily: "'Source Sans 3', sans-serif",
  fontSize: '12px', fontWeight: 500,
  textTransform: 'uppercase', letterSpacing: '0.07em',
  color: '#6B5040', marginBottom: '6px',
};
const focusStyle = {
  onFocus: e => e.target.style.borderColor = '#C1603A',
  onBlur: e => e.target.style.borderColor = '#C8BBAA',
};

function CreateRecipe() {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '',
    ingredients: { veggies: '', spices: '', dairy: '', other: '' },
    instruction: '', image: '', category: '', cookingtime: '', difficulty: 'Easy'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('ingredients.')) {
      const key = name.split('.')[1];
      setFormData({ ...formData, ingredients: { ...formData.ingredients, [key]: value } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const recipeData = {
      ...formData,
      ingredients: {
        veggies: formData.ingredients.veggies.split(',').map(s => s.trim()).filter(Boolean),
        spices: formData.ingredients.spices.split(',').map(s => s.trim()).filter(Boolean),
        dairy: formData.ingredients.dairy.split(',').map(s => s.trim()).filter(Boolean),
        other: formData.ingredients.other.split(',').map(s => s.trim()).filter(Boolean),
      }
    };
    try {
      await createRecipe(recipeData, token);
      navigate('/recipes');
    } catch {
      alert('Failed to create recipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F7F2E8' }}>
      {/* Navbar */}
      <nav style={{
        background: '#4A3728', padding: '0 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '64px', borderBottom: '3px solid #C1603A',
      }}>
        <span onClick={() => navigate('/')} style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: '1.5rem', fontWeight: 600, color: '#F7F2E8', cursor: 'pointer',
        }}>
          Savor<span style={{ color: '#E8876A', fontStyle: 'italic' }}>Sphere</span>
        </span>
        <button onClick={() => navigate('/recipes')} style={{
          fontFamily: "'Source Sans 3', sans-serif", fontSize: '13px',
          background: 'transparent', color: '#D9CDB8',
          border: '1px solid rgba(217,205,184,0.3)', borderRadius: '6px',
          padding: '7px 16px', cursor: 'pointer',
        }}>← All Recipes</button>
      </nav>

      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: '1.9rem', color: '#4A3728', marginBottom: '4px',
        }}>Create a Recipe</h1>
        <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '14px', color: '#9C7B62', marginBottom: '2rem' }}>
          Share your culinary secret with the world.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Basic info card */}
          <div style={{
            background: '#FDFAF4', border: '1px solid #E0D8CC',
            borderRadius: '14px', padding: '1.5rem', marginBottom: '1.25rem',
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1rem', color: '#4A3728', marginBottom: '1rem' }}>
              Basic Info
            </h3>
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Recipe Title *</label>
              <input type="text" name="title" placeholder="e.g. Grandma's Dal Tadka"
                value={formData.title} onChange={handleChange} required style={inputStyle} {...focusStyle} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Description *</label>
              <textarea name="description" placeholder="What makes this recipe special?"
                value={formData.description} onChange={handleChange} required rows={3}
                style={{ ...inputStyle, resize: 'vertical' }} {...focusStyle} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={labelStyle}>Category *</label>
                <input type="text" name="category" placeholder="e.g. Main Course"
                  value={formData.category} onChange={handleChange} required style={inputStyle} {...focusStyle} />
              </div>
              <div>
                <label style={labelStyle}>Cooking Time *</label>
                <input type="text" name="cookingtime" placeholder="e.g. 45 minutes"
                  value={formData.cookingtime} onChange={handleChange} required style={inputStyle} {...focusStyle} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Difficulty *</label>
              <select name="difficulty" value={formData.difficulty} onChange={handleChange}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          {/* Ingredients card */}
          <div style={{
            background: '#FDFAF4', border: '1px solid #E0D8CC',
            borderRadius: '14px', padding: '1.5rem', marginBottom: '1.25rem',
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1rem', color: '#4A3728', marginBottom: '4px' }}>
              Ingredients
            </h3>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: '12px', color: '#9C7B62', marginBottom: '1rem' }}>
              Comma-separate multiple items in each field.
            </p>
            {[
              { key: 'veggies', label: 'Vegetables', placeholder: 'onion, tomato, garlic' },
              { key: 'spices', label: 'Spices', placeholder: 'cumin, turmeric, garam masala' },
              { key: 'dairy', label: 'Dairy', placeholder: 'milk, paneer, ghee' },
              { key: 'other', label: 'Other', placeholder: 'lentils, oil, water' },
            ].map(({ key, label, placeholder }) => (
              <div key={key} style={{ marginBottom: '0.85rem' }}>
                <label style={labelStyle}>{label}</label>
                <input type="text" name={`ingredients.${key}`}
                  placeholder={placeholder}
                  value={formData.ingredients[key]} onChange={handleChange}
                  style={inputStyle} {...focusStyle} />
              </div>
            ))}
          </div>

          {/* Instructions card */}
          <div style={{
            background: '#FDFAF4', border: '1px solid #E0D8CC',
            borderRadius: '14px', padding: '1.5rem', marginBottom: '1.25rem',
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1rem', color: '#4A3728', marginBottom: '1rem' }}>
              Instructions *
            </h3>
            <textarea name="instruction" placeholder="Describe each step clearly…"
              value={formData.instruction} onChange={handleChange} required rows={6}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }} {...focusStyle} />
          </div>

          {/* Image card */}
          <div style={{
            background: '#FDFAF4', border: '1px solid #E0D8CC',
            borderRadius: '14px', padding: '1.5rem', marginBottom: '2rem',
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1rem', color: '#4A3728', marginBottom: '1rem' }}>
              Image URL *
            </h3>
            <input type="text" name="image" placeholder="https://..."
              value={formData.image} onChange={handleChange} required style={inputStyle} {...focusStyle} />
            {formData.image && (
              <img src={formData.image} alt="preview"
                style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '6px', marginTop: '12px' }}
                onError={e => e.target.style.display = 'none'} />
            )}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="submit" disabled={loading} style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: '15px', fontWeight: 500,
              padding: '12px 32px', background: loading ? '#9C7B62' : '#C1603A',
              color: '#FDFAF4', border: 'none', borderRadius: '6px',
              cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '0.03em',
            }}>
              {loading ? 'Publishing…' : 'Publish Recipe'}
            </button>
            <button type="button" onClick={() => navigate('/recipes')} style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: '15px',
              padding: '12px 24px', background: 'transparent', color: '#9C7B62',
              border: '1.5px solid #C8BBAA', borderRadius: '6px', cursor: 'pointer',
            }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateRecipe;
