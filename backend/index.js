const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const http = require('http');
const {Server} =require('socket.io')
const mainrouter = require('./routes/mainrouter');

dotenv.config();






const yargs = require('yargs');  // it helps to  read command from terminal 
const{hideBin} = require('yargs/helpers'); 

const{initRepo} = require('./controllers/init');
const{addRepo} = require('./controllers/add');
const{commit} = require('./controllers/commit');
const{push} = require('./controllers/push');
const{pull} = require('./controllers/pull');
const{revert} = require('./controllers/revert');
const { Socket } = require('dgram');





yargs(hideBin(process.argv))
.command("start","New sever started ",{},startServer)
.command('init'," initialising  a new repository",{},initRepo)
.command('add <file>'," Add a file to the repository",(yargs)=>{
    yargs.positional("file",{
        description :"File to add to the staging area",
        type:"string"
    });
},(argv)=>{
    addRepo(argv.file);  // staging area mein file add karne ke liye addRepo function call karenge aur usme file ka path pass karenge as argument
})
.command('commit'," commit changes to the repository",(yargs)=>{yargs.positional("message",{
        description :"Commit message",
        type:"string"
    })},(argv)=>{
    commit(argv.message); // commit function call karenge aur usme commit message pass karenge as argument
})
.command('push'," push changes to the remote repository",{},push)
.command('pull'," pull changes from the remote repository",{},(argv)=>{pull();})
.command('revert <commitId>'," revert changes in the working directory",(yargs)=>{
    yargs.positional("commitId",{
        description :"Commit ID to revert to",
        type:"string"
    })
},(argv)=>{
    revert(argv.commitId);
})
.demandCommand(1,"you need to enter atlest one command  ")
.help().argv;;


function startServer(){
   const app = express();
   const port = process.env.PORT || 3000;

   app.use(bodyParser.json());
   app.use(cors());

   const mongoURL = process.env.MONGODB_URL;
   mongoose.connect(mongoURL)
   .then(()=>{
      console.log("MongoDB connected Successfully!!")      
    })
    .catch((err)=>{
     console.log("Unable to connect", err)
   })

   app.use(cors({origin: "*"}));

   app.use('/', mainrouter);
   const httpServer = http.createServer(app);
   const io = new Server(httpServer,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
   });
   io.on("connection",(Socket)=>{
    Socket.on("joinRoom",(userID)=>{
        user = userID;
        console.log("======");
        console.log(user);
        console.log("======");
        Socket.join(userID);
        
        
    })
   }
   
)
   
const db = mongoose.connection;
db.once("open",()=>{
    console.log("CRUD operation called !!");

    //CRUD operations
    httpServer.listen(port,()=>{
        console.log(`Server is running on th port${port}`);
        
    })
    
})

}