const fs = require("fs").promises;
const path = require('path');


async function addRepo(filePath) {
   // we have to make a copy of that file and move it into the new folder which is staging
   const repoPath = path.resolve(process.cwd(),".mygit");  //takiing that path

   const StagingPath = path.join(repoPath,"staging"); // creating ataging inside the mygit

   try{
      await fs.mkdir(StagingPath,{recursive:true});
      const fileName = path.basename(filePath); // reading fiel name with the path 
      await fs.copyFile(filePath,path.join(StagingPath,fileName));
      console.log(`${fileName} added to the staging area!`);
      
   }
   catch(err){

      console.log("Error adding file ",err);
         }

  
}

module.exports = {addRepo}
