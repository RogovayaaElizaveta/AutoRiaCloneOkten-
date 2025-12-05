
import { CronError } from "cron/dist/errors";
import {config} from "../configs/config"
import { timeHelper } from "../helpers/time.helper";
import { tokenRepository } from "../repositories/token.repository";
import { CronJob } from "cron";
const handle =async() =>{
    try{

const lifetime =config.JWT_REFRESH_LIFETIME;
const {value,unit} =timeHelper.parseLifeTime(lifetime);
const date =timeHelper.subFormCurrentTime(value,unit);
  const count =         tokenRepository.deleteBeforeDate(date);


if(count){
    console.log(`deleted ${count} old tokens`);
}



    }catch(e){
        console.log(e.message);
    }
}


export const removeOldTokensCron =new CronJob("0 * * * * *",handle);