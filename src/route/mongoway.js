const express = require('express');
const {alluser , createNewUser , patchUpdate , deleterUser} = require('../controller/modelcontrol.js')
const {checkExistence} = require('../middleware/modelware.js')

const route = express.Router();

route.get('/allusers' , alluser )
route.post('/createnewuser' ,checkExistence, createNewUser )
route.patch('/patchupdate/:name' ,patchUpdate )
route.delete('/delete/:id' ,deleterUser )

module.exports = route