const express = require('express'); 

const userrouter = express.Router();
const userController = require('../controllers/userController');

userrouter.get('/allUsers',userController.getAllusers);
userrouter.post('/signup',userController.signup);
userrouter.post('/login',userController.login);
userrouter.get('/userProfile/:id',userController.getUserProfile);
userrouter.put('/updateProfile/:id',userController.updateUserProfile);
userrouter.delete('/deleteProfile/:id',userController.deleteUserProfile);
 


module.exports = userrouter;