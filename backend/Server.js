require('dotenv').config()
const express = require('express')
const app = express();
const mongoose = require('mongoose')
const cors = require('cors')
const port = process.env.PORT || 6000
const userRoutes = require('./routes/userRoutes')
const recipeRoutes = require('./routes/recipeRoutes')


mongoose.connect(process.env.MONGODB_URI)
.then(()=> console.log("MongooDB connected"))
.catch(err=> console.log("Error has deteced", err));

app.use(cors());
app.use(express.json())
app.use('/api/users', userRoutes)
app.use('/api/recipes', recipeRoutes)

app.get('/', (req, res)=>{
    res.send("worked");
});

app.listen(port,  () => {
  console.log(`Server running at http://localhost:${port}`);
});