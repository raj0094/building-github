const { log } = require('console');

const fs  = require('fs').promises; // it helps to create a new file and write data into it 
const path = require('path');


async function initRepo() {
  const repoPath = path.resolve(process.cwd(),".mygit") //it give the current working directory and mygit is the name of that hidden folder which will create after init
  const commmitPath  = path.join(repoPath,"commits")  // this is  create inside  the hidden when all the commit cahages is there .

  try{
     await fs.mkdir(repoPath,{recursive:true})  // recursive true menas we can create a folder insde a folder
     await fs.mkdir(commmitPath,{recursive: true})
     await fs.writeFile(
      path.join(repoPath,'config.json'),
      JSON.stringify({bucket : process.env.S3_BUCKET})
     )
     console.log("Repository initialised :)");
     
   }catch(err){
     console.log("Error initialsing the repository" , err);
   }
}

module.exports = {initRepo}
