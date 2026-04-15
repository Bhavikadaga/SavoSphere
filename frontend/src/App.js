import './styles/theme.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import { AuthProvider } from './context/AuthContext';
import RecipeBrowse from './pages/RecipeBrowse'
import Login from './pages/Login'
import Signup from './pages/Signup'
import CreateRecipe from './pages/CreateRecipe';
import RecipeDetail from './pages/RecipeDetail';
import EditRecipe from './pages/EditRecipe';
import Landing from './pages/Landing';

function App(){
  return(
    <AuthProvider>
      <Router>
        <div className='App'>
          <Routes>
            <Route path='/' element={<Landing/>} />
            <Route path='/recipes' element={<RecipeBrowse />} />
            <Route path='/login' element={<Login/>} />
            <Route path='/signup' element={<Signup/>} />
            <Route path='/create-recipe' element={<CreateRecipe/>} />
            <Route path='/recipe/:id' element={<RecipeDetail/>} />
            <Route path='/edit-recipe/:id' element={<EditRecipe/>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}
export default App;