const fs = require('fs');
const path = require('path');
const { promisify } = require('util'); // this package check that  is commitId in there  or not
const readdir =promisify(fs.readdir); // it read if that dir exist
const copyFile = promisify(fs.copyFile); // it copy the file from one place to another



async function revert (commitId) {
   const repoPath = path.resolve(process.cwd(),'.mygit');
   const commitPath = path.join(repoPath,"commits");

   try{
      const commitDirs = await path.join(commitPath,commitId); // it check that commitId exist in the commits directory or not
      const files = await readdir(commitDirs);
      const parentDir = path.resolve(repoPath,"..");
      for(const file of files){
         await copyFile(path.join(commitDirs,file),path.join(parentDir,file))
      }

      console.log(`commit${commitId} reverted succesfully!!`);
      

   }catch(err){
      console.log("Unable to revert",err);
      
   }
   
   
}

module.exports = {revert}