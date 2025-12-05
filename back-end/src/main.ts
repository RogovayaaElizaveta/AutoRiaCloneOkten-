import mongoose from "mongoose";
import { NextFunction, Request,Response } from "express";
import { IUserDTO } from "./interfaces/user.Interface";
import {config} from "../src/configs/config"
import { apiRouter } from "./routers/api.router";
import { ApiErrors } from "./errors/api.errors";
import { swaggerDocument, swaggerUI } from "./configs/swagger.config";
import path from "node:path";
import cors from  "cors";
import { cronRunner } from "./crons";
const express = require("express");
const { userService } = require("./services/user.service");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({origin:[
  'http://localhost:3000'
]}));

app.use('/media',express.static(path.join(process.cwd(),'upload')))



app.use("/", apiRouter)

app.use("/docs",swaggerUI.serve,swaggerUI.setup(swaggerDocument));
app.use(
  "*",
  (err:ApiErrors,req:Request ,res:Response,next:NextFunction) =>{
    const status =err.status ||500;
    const message =err.message ?? "Something went wrong";
    res.status(status).json({status,message});
  },
);

process.on("uncaughtException",(err)=>{
  console.log("uncaughtException",err);
  process.exit(1);
});


////Main Api 
app.get('/users', async (req:Request ,res:Response) =>{
  const data =await userService.getAll();
  res.json(data);
});


app.post('/users', async (req:Request ,res:Response) =>{
  const user =req.body as IUserDTO;
  const data =await userService.create(user);
  res.json(data);
});

app.get('/users/:id', async (req:Request ,res:Response) =>{
  const {id} = req.params;
  const data =await userService.getById(id)
  res.json(data);
});








//////Db connection mongoodb

const dbConnection =async () =>{
  let dbCon =false
path.basename()
  while(!dbCon){
try{
    console.log('dddd');
    await mongoose.connect(confirm.MONGO_URI)
    dbCon=true
    console.log('ddddd');
}catch(e){
  console.log('dkdjdjjdjjdd');
  await new Promise(resolve =>setTimeout(resolve ,3000))
}
  }
}



const start = async  ()=>{
try{
await dbConnection()
app.listen(config.PORT ,async() =>{
  console.log('');
  await cronRunner();
})


}catch(e){
console.log(e)
}
}
start()























////////////////////////////////////////////
//app.get('/users' ,(req,res)=>{//////
//   res.query;
//});
//app.post('/users' ,(req,res)=>{
// console.log(  req.body);
// res.end('hello user');
//});
//app.get('/users/:name' ,(req,res)=>{
// console.log( req.params.name);
// // res.end('hello');
//});

//app.put('/users' ,(req,res)=>{
//  res.end('update users');
//});

//app.delete('/users' ,(req,res)=>{
//  res.end('update users');
//});

//////app.post("/users", async (req, res) => {//////
 ////const user = req.body;
  ////const data = await userService.create(user);
 //// res.json(data);
//////});

//////app.get("/users", async (req, res) => {//////
  ////const data = await userService.getAll();
  ////return res.json(data);
//////});

//////app.get("/users/:id", async (req, res) => {//////
  ////const id = req.params.id;
  ////const data = await userService.getById(id);
  ////res.json(data);
//////});

//////app.put("/users/:id", async (req, res) => {
  ////const user = req.body;
  ////const { id } = req.params;
  ////const data = await userService.updateById(id, user);
  ////res.json(data);
////});

//////app.delete("/users/:id", async (req, res) => {
  //const user = req.body;
  //const { id } = req.params;
  //await userService.deleteById(id);
  //res.end();
//////);

//////app.listen(3000, () => {
  ////console.log("server run");
//////});
