const express = require('express'); 

const issuerouter = express.Router();
const issuerController = require('../controllers/issueController');


issuerouter.post('/issue/create',issuerController.createIssue);
issuerouter.put('/issue/update/:id',issuerController. updateIssueById);
issuerouter.delete('/issue/delete/:id',issuerController.deleteIssueById);
issuerouter.get('/issue/all',issuerController.getAllIssues);
issuerouter.get('/issue/:id',issuerController.getIssueById);

 


module.exports = issuerouter;