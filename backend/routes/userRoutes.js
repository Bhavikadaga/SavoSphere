const express = require('express');
const Routers = express.Router();
const {signup, login} = require('../controllers/userController');

Routers.post('/signup', signup)

Routers.post('/login', login)

module.exports = Routers;