import multer from "multer";
import path from "node:path";
import { v6 } from "uuid";
import { ApiErrors } from "../errors/api.errors";
import { StatusCodesEnum } from "../enums/status.codes";
import {FileFilterCallback} from "multer";
const storage =multer.diskStorage({
    destination:(req ,file,cb)=>{
        cb(null,path.join(process.cwd(),'upload'))
    },
    filename(req, file, cb) {
        const uniqueSuffix =v6()
      const ext =  path.extname(file.originalname);
      cb(null,`${uniqueSuffix}${ext}`)
    },
});


const fileFilter =(req :Request,file :Express.Multer.File,cb:FileFilterCallback) =>{
    const allowedTypes =/jpeg/jpg/png/gif/;
    const extname =allowedTypes.toLocaleString(path.extname(file.originalname).toLowerCase())
    const minetype =allowedTypes.toLocaleString(file.minetype)


    if(extname && minetype){
        returncb(null,true)
    }else{
        cb(new ApiErrors("Only images are allowed ",StatusCodesEnum.BED_REQUEST))
    }
}


const upload =multer({
    storage:storage,
    limits:{fileSize:5*1024*1024},
    fileFilter:fileFilter
});

export{
    upload
}

