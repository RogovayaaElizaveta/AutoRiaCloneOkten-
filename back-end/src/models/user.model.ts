import { model } from "mongoose";
import { Schema } from "mongoose";
import { IUser } from "../interfaces/user.Interface";
import { RoleEnum } from "../enums/role.enum";
import path from "node:path";




const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    // Роль користувача
    role: {
      enum: RoleEnum,
      type: String,
      required: true,
      default: RoleEnum.USER, // BUYER/SELLER/MANAGER/ADMIN
    },

    // Permissions (для майбутньої системи пермішнів)
    permissions: {
      type: [String],
      default: [], // масив рядків, напр. ['CREATE_CAR','VIEW_STATS']
    },

    // Тип акаунту
    accountType: {
      type: String,
      enum: ['BASIC', 'PREMIUM'],
      default: 'BASIC',
    },

    // Блокування
    isBlocked: {
      type: Boolean,
      default: false,
    },

    // Інші поля
    name: { type: String, required: true },
    surname: { type: String, required: true },
    age: { type: Number, required: true },
    avatar: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },

  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password;
        if (ret.avatar) {
          ret.avatar = `/media/${path.basename(ret.avatar)}`;
        }
        return ret;
      },
    },
  }
);


export const User =model<IUser>("user" ,userSchema);












//const userSchema  =new Schema(
 //   {
  //      email:{type:String ,required:true ,unique:true},
   //     password:{type:String,required:true},
//
    //       enum:RoleEnum,
     //       type:String,
     //       required:true,
      //      default:RoleEnum.USER
      //  },
      //  name:{type:String ,required :true},
   // surname:{type:String,required:true},
   // age:{type:Number ,required:true},
   // avatar:{type:String,default:''},
   // isDeleted:{type:Boolean,default:false},
    // isVerified:{type:Boolean,default:false},
     //  isActive:{type:Boolean,default:true},
     //
    //},
//
//
   // {timestamps:true,versionKey:false,
  //      toJSON:{
   //         transform:(doc ,ret)=>{
    //            delete  ret.password;
    //           if( ret.avatar){
     //      ret.avatar =   `/media/${path.basename(ret.avatar)}`;
     //          }
     //           return ret;
  //  //        },
 //       },
 //   },
//);
//export const User =model<IUser>("user" ,userSchema);

