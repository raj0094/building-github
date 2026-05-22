const express = require('express'); 

const reporouter = express.Router();


const repoController = require('../controllers/repoController');



reporouter.post('/repo/create',repoController.createRepository);
reporouter.get('/repo/all',repoController.getAllRepositories);
reporouter.get('/repo/:id',repoController.fetchRepositorybyId);
reporouter.get('/repo/name/:name',repoController.fetchRepositorybyname);
reporouter.get('/repo/user/:userId',repoController.fetchRepositoryForcurrentUser);
reporouter.put('/repo/update/:id',repoController.updateRepository);
reporouter.delete('/repo/delete/:id',repoController.deleteRepository);
reporouter.patch('/repo/:id/visibility',repoController.toggleVisibilityById);
reporouter.post('/repo/:id/star', repoController.toggleStar);

module.exports = reporouter;