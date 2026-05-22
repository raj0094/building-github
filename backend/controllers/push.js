const fs = require('fs').promises;
const path = require('path');

const {s3,S3_BUCKET} = require('../config/aws-config');



async function push () {
  const repoPath = path.resolve(process.cwd(),".mygit");

  const commitsPath = path.join(repoPath,"commits");

  try{

    const commitDirs = await fs.readdir(commitsPath);
    for(const commitDir of commitDirs){
      const commitPath = path.join(commitsPath, commitDir); //this is the path of each commit directory
      const files = await fs.readdir(commitPath); // reading the individual files in the commit directory

      for(const file of files){
        const filePath  = path.join(commitPath,file); // this is the path of each file in the commit directory
        const FileContent =  await fs.readFile(filePath); // reading the content of the file
        const params ={
          Bucket : S3_BUCKET,
          Key:`commits/${commitDir}/${file}`,
          Body:FileContent,
        }
        await s3.upload(params).promise();
      }
      console.log("All commit push successfully to s3!");
      

    }
  }catch(err){
    console.log("Error in pushing to s3",err);
    
  }
   
}

module.exports = {push}