const express = require('express');
const route = express.Router();
const {addTask , getAlltaskAPI , deleteTask} = require('../controller/TaskController.js');
const protect = require('../middleware/authmiddleware.js')

route.post('/newtask',protect ,addTask );
route.get('/alltask' ,protect, getAlltaskAPI);
route.delete('/deletetask/:id',protect , deleteTask)

module.exports = route