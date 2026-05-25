require('dotenv').config()
const express = require('express');
const app = express();
const  mongoose = require('mongoose');
const routing = require('./route/mongoway.js');
const route2 = require('./route/authroute.js');
const taskRoute = require('./route/TaskRoute.js')
const cors = require('cors');


app.use(cors())
app.use(express.json())

app.use('/server' , route2);
app.use('/server2' , routing);
app.use('/server3' , taskRoute)



mongoose.connect(process.env.MONGO_URI)
.then(()=> {
    console.log("mongo is working")
})
.catch(() =>{
    console.log("an error occured");
    
})

const port = process.env.PORT || 8900
app.listen(port ,()=> {
    console.log("server is running on port 8900")
})