import{userRepository} from "../repositories/user.repository";
import { IUser,IUserCreateDTO, IUserQuery }from "../interfaces/user.Interface";
import { ApiErrors } from "../errors/api.errors";
import { StatusCodesEnum } from "../enums/status.codes";
import { IPaginatedResponse } from "../interfaces/pagination-response.interfase";


class UserService {
  public async  getAll(query:IUserQuery):Promise<IPaginatedResponse<IUser>>{
   const data  = await userRepository.getAll(query);
   const totalItem=data.length;
const totalPage=Math.ceil(totalItem/query.pageSize);
   return {
totalItem,
totalPage,
prevPage:!!(query.page-1),
nextPage:query.page+1<totalPage,
data,
   };

  }
   public create(user:IUserCreateDTO):Promise<IUser[]>{
    return userRepository.create(user)
  }
 public async  getById(userId:string):Promise<IUser[]>{
  const  user =await userRepository.getById(userId);
   if(!user){
    throw new ApiErrors("User not found ",StatusCodesEnum.NOT_FOUND);
   }
    return user;
  }


  public async  updateById(userId:string,user:Partial<IUser>):Promise<IUser[]>{
    const  data =await userRepository.getById(userId);
   if(!data){
    throw new ApiErrors("User not found ",StatusCodesEnum.NOT_FOUND);
   }
    return userRepository.updateById(userId,user)
  }



  public async  deleteById(userId:string):Promise<void>{
    const  data =await userRepository.getById(userId);
   if(!data){
    throw new ApiErrors("User not found ",StatusCodesEnum.NOT_FOUND);
   }
    await userRepository.deleteById(userId)
  }


  public async isEmailUnique(email:string):Promise<void>{
    const user =await userRepository.getByEmail(email)
    if(user){
      throw new ApiErrors('User is already exists' ,StatusCodesEnum.BED_REQUEST);
    }
  }

  public async isActive(id:string):Promise<void>{
 const user = await this.getById(id);
 return user.isAtive;
  }

  public blockUser(user_id:string):Promise<IUser>{
  return  userRepository.blockUser(user_id);
  }
   public unBlockUser(user_id:string):Promise<IUser>{
  return  userRepository.unBlockUser(user_id);
  }

  public   getByEmail(email:string):Promise<IUser>{
    return    userRepository.getByEmail(email);
  }

  

}

export const userService =new UserService();



















//const { userRepository } = require("../repositories/user.repository");

//class UserService {
 // async getAll() {
 //   return await userRepository.getAll();
 // }
 // async create(user) {
 //   return await userRepository.create(user);
 // }
 // async getById(id) {
 //   return await userRepository.getById(id);
 // }
 // async updateById(id, user) {
 //   return await userRepository.updateById(id, user);
 // }
 // async deleteById(id) {
   // return await userRepository.deleteById(id);
//  }//
//}

//const userService = new UserService();

//module.exports = {
 // userService
//};
