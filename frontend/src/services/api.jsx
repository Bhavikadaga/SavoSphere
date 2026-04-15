import axios from 'axios'
const API_URL = 'http://localhost:5000/api';

export const signup = async(userData)=>{
    const response = await axios.post(`${API_URL}/users/signup`, userData);
    return response.data;
}

export const login = async(credentials)=>{
    const response = await axios.post(`${API_URL}/users/login`, credentials);
    return response.data;
}

export const getAllRecipes = async() =>{
    const response = await axios.get(`${API_URL}/recipes`);
    return response.data;
}

export const getRecipeById = async(id)=>{
    const response = await axios.get(`${API_URL}/recipes/${id}`);
    return response.data;
}

export const createRecipe = async(recipeData, token)=>{
    const response = await axios.post(`${API_URL}/recipes`, recipeData, {
        headers: {Authorization: `Bearer ${token}`}
    })
    return response.data;
}

export const updateRecipe = async (id, recipeData, token) => {
    const response = await axios.put(`${API_URL}/recipes/${id}`, recipeData, {
        headers: {Authorization: `Bearer ${token}`}
    });
    return response.data;
};

export const deleteRecipe = async(id, token)=>{
    const response = await axios.delete(`${API_URL}/recipes/${id}`, {
        headers: {Authorization: `Bearer ${token}`}
    })
    return response.data;
}