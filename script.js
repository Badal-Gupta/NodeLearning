const fs = require('fs');
// // writing in the file
// fs.writeFile("hey.txt","kaisan baa vixen",function(err){
//     if(err) console.log(err);
//     else console.log("done");
// })
// //append 
// fs.appendFile("hey.txt"," hum badhiya tum sunao",function(err){
//     if(err) console.log(err);
//     else console.log("done dna done");
// })
// rename file 
// fs.rename("hey.txt","hello.txt",function(err){
//     if(err) console.log(err);
//     else console.log("done");
// })

//copy file 
// fs.copyFile("hello.txt","./copy/copy.txt",function(err){
//     if(err) console.log(err);
//     else console.log("done");
// })

//unlink
// fs.unlink("hello.txt",function(err){
//     if(err) console.log(err);
//     else console.log("removed");
// })

//remove directory rmdir or rm 
// fs.rmdir("./copy",{recursive: true}, function(err){
//     if(err) console.log(err);
//     else console.log(err);
// })

//read file 
// fs.readFile("hey.txt",function(err,data){
//     if(err) return console.log(err);
//     console.log(data.toString());
// })

//http
// const http = require('http');
// const server = http.createServer(function(req,res){
//     res.end("Hello World!");
// })

// server.listen(3000);


// express
const express = require('express')
const app = express()

app.use(function(req,res,next){
    console.log("middleware chala");
    next();
}) // middle ware hai first yeh chalega then route 

app.use(function(req,res,next){
    console.log("one more middle ware");
    next();
})// yeh ek aur middle ware jo chalega iske baad jo route call karoge wo chalega 


app.get("/",function(req,res){
    res.send('hello world')
})

app.get("/profile",function(req,res){
    res.send('hello world in profileeeee')
})


app.listen(3000)