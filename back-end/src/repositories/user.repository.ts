import { User } from "../models/user.model";
import { IUser,IUserCreateDTO, IUserQuery, IUserUpdateDTO } from "../interfaces/user.Interface";
import { FilterQuery } from "mongoose";
import { IPaginatedResponse } from "../interfaces/pagination-response.interfase";
import { Token } from "../models/token.model";
import { date } from "joi";
class UserRepository{
public getAll(query:IUserQuery):Promise<[IUser[],number]>{
  const [data,totalItem] =await userRepository.getAll(query);
  let data,totalItem;
  if(dataFromDb.length){
    data= dataFromDb[0].data;
    totalItem=dataFromDb[0].totalItems;
  }
  const skip = query.pageSize*(query.page -1);
const filterObject :FilterQuery<IUser>={isDeleted:false}

if(query.search){
  filterObject.$or=[
    {name:{$regex:query.search,$options:"i"}},
     {surname:{$regex:query.search,$options:"i"}},
  ];
}
const orderObject ={};
if(query.order){
  if(query.order.startsWith("-")){
    orderObject[query.order.slice(1)]=1;
  }else{
    orderObject[query.order]=1;
  }
}
return Promise.all([
User.find(filterObject).limit(query.pageSize).skip(skip),
User.find(filterObject).countDocuments()
])
return User.aggregate([
  {
    $match:filterObject,

  },
  {
  $sort:orderObject
  },
  {
    $group:{
      _id:null,
      totalPage:{$sum:1},
      data:{$push :"$$ROOT"}
    }
  },
  {
    $project:{_id:0},
  }
]).
  
  //return  User.find(filterObject).limit(query.pageSize).skip(skip);  
  //Promise.all([  
    

//User.countDocuments(),
 // ]);
    
}
public create(user:IUserCreateDTO):Promise<IUser[]>{
  return User.create()
}
public  getById(userId:string):Promise<IUser[]>{
  return User.findById(userId)
}
public  updateById(userId:string,user:Partial<IUser>):Promise<IUser[]>{
  return User.findByIdAndUpdate(userId,user, {new:true})
}

public  deleteById(userId:string):Promise<IUser[]>{
  return User.findByIdAndDelete(userId)
}
  public getByEmail(email:string):Promise<IUser>{
    return User.findOne({email});
  }

  public blockUser(userId:string):Promise<IUser>{
    return User.findByIdAndUpdate(userId,{isActive:false},{new:true});
  }


   public unBlockUser(userId:string):Promise<IUser>{
    return User.findByIdAndUpdate(userId,{isActive:true},{new:true});
  }
  public async deleteBeforeData(date:Date):Promise<number>{
    const result =await Token.deleteMany({createdAt:{$lt:date}});
    return result.deletedCount;
  }
}
export const userRepository = new UserRepository();



















//c//onst { read, write } = require("../services/fs.services");

//class UserRepository {
 // async getAll() {
 //   return read();
 // }
//
 // async create(user) {
  //  const users = await read();
  //  const newUser = {
  //    id: users.length ? users[users.length - 1].id + 1 : 1,
   //   name: user.name,
   //   surname: user.surname,
   //   age: user.age
   //};
   // users.push(newUser);
   //await write(users);
   // return newUser;
  //}
  //async getById(id) {
   // const users = await read();

   // const index = users.findIndex(user => user.id === Number(id));
   // return users[index];
  //}
  //async updateById(id, user) {
   // const users = await read();
   // const index = users.findIndex(user => user.id === Number(id));
   //user.id = id;
   //users[index] = user;
    //await write(users);
   //return user;
  //}
  //async deleteById(id) {
   // const users = await read();
   // const index = users.findIndex(user => user.id === Number(id));
   // users.splice(index, 1);
   // await write(users);
  //}
//}

//const userRepository = new UserRepository();

//module.exports = {
 // userRepository
//};
