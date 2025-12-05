import axios from "axios";
import { authService } from "../src/services/auth.service";
import { router } from "../router";
import { urls } from "../constants/urls";

const apiService =axios.create({baseURL:'/api'});
let isRefreshing =false


type IWailList =() =>void
const waitList:IWailList[]=[]






apiService.interceptors.request.use(req  =>{
  const accessToken =       authService.getAccessToken();

  if(accessToken){
    req.headers.authorization =`Bearer ${accessToken}`
  }
})

apiService.interceptors.response.use(res =>{
    return res
},
async (error:AxiosError)=>{
   const originalRequest =  error.config;

if(error.response.status === 401){
    if(!isRefreshing){
    isRefreshing =true
    try{
  await authService.refresh()
  runAfterRefresh()
  isRefreshing =false
  return apiService(originalRequest)
    }catch(e){
   authService.deleteTokens()
   isRefreshing=false
   router.navigate('/login?sessionExpired=true')
   return Promise.reject(error)
    }
   }
   if(originalRequest.url === urls.auth.refresh){
    return Promise.reject(error)
   }

   return new Promise(resolve =>{
    subscribeWaitLists(()=>{
        resolve(apiService(originalRequest))
    })
   })
}
return Promise.reject(error)
}


})

const subscribeWaitLists =(cb:IWailList):void=>{
    waitList.push(cb)
}

const runAfterRefresh =() =>{
    while(waitList.length){
        const db =waitList.pop();
        cb()
    }
}

export {
    apiService
}