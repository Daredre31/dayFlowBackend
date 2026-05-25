const express = require('express');
const {createUser , findallUser  , loginUser} = require('../controller/authcontroller')
const route = express.Router();


route.post('/live',createUser)
route.get('/liveuser',findallUser)
route.post('/livelogin',loginUser)

module.exports = route