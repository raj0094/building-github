const express = require('express');

const mainrouter = express.Router();
const userrouter = require('./userrouter');
const reporouter = require('./reporouter')
const issuerouter = require('./issuerouter');

mainrouter.use(userrouter);
mainrouter.use(reporouter);
mainrouter.use(issuerouter);

mainrouter.get('/',(req,res)=>{
    res.send("hello i am listing ")
})

module.exports = mainrouter;