const fs = require('fs').promises;
const path  = require('path');

const{s3,S3_BUCKET} = require('../config/aws-config');

async function pull() {
   const repoath  = path.resolve(process.cwd(),".mygit");
   const commitPath  = path.join(repoath,"commits");

   try{
      const data = await s3.listObjectsV2({Bucket:S3_BUCKET,
         Prefix:"commits/",
      }).promise(); // this will give the list of all (commits )object which is pressent in the bucket

      const objects  = data.Contents; // give the complete list of object in bucket 

      if (!objects || objects.length === 0) {
         console.log("No commits found in S3 bucket");
         return;
      }

      for(const object of objects){
         const key = object.Key; // it basically give the path of the object in the bucket like commits/commit1/file1.txt
         
         // Skip if key is just the prefix itself
         if (key === "commits/") continue;
         
         const commitDir = path.join(commitPath,path.dirname(key).split('/').pop()); //this will give the path of the commit directory in local like .mygit/commits/commit1

         await fs.mkdir(commitDir,{recursive:true}); // this will create the commit directory in local if it is not present

         const params = {
            Bucket:S3_BUCKET,
            Key:key,
         };

         const fileContent =await s3.getObject(params).promise();
         await fs.writeFile(path.join(commitDir,path.basename(key)),fileContent.Body);
         console.log(`Pulled: ${key}`);

       
         
         
      }
      console.log("All commit pulled from s3");






   }catch(err){
      console.log("Unable to pull from s3",err);
      
   }

  
}

module.exports = {pull}
