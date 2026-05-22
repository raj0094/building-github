const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// commit function will take the commit message as an argument and it will create a new commit with that message and it will also create a new folder inside the .mygit folder with the name of the commit id and it will also create a new file inside that folder with the name of the commit message and it will also copy all the files from the staging area to that folder

 

async function commit(message) {
   const repoPath = path.resolve(process.cwd(), ".mygit");
   const stagedPath = path.join(repoPath, "staging"); //need this because we have to move staging file to commit 
   const commitPath = path.join(repoPath,"commits")

   try {
      await fs.mkdir(commitPath,{recursive:true});
      const commitId = uuidv4(); // generating unique commit id using uuid package
      const commitDir = path.join(commitPath,commitId); // creating a new folder with the name of the commit id inside the commits folder
      await fs.mkdir(commitDir,{recursive:true}); // creating the folder

      const files = await fs.readdir(stagedPath); // reading all the files from the staging area

      for(const file of files){
         await fs.copyFile(path.join(stagedPath,file), path.join(commitDir,file));
      } // copying all the files from the staging area to the commit folder

      await fs.writeFile(
         path.join(commitDir,"commit.json"),
         JSON.stringify({ message, date: new Date().toISOString()})
      ); // this will cteate a new file with name commit.json inside the commit folder and it will also write the commit message and the date of the commit in that file

      console.log(`commit ${commitId} is done !`);
      
   } catch (error) {
     console.log("Error in commit", error);
     
   }
}

module.exports = {commit}
