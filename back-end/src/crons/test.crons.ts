import { CronJob } from "cron";


const handle =async () =>{
    console.log("Hello from cron ");
};


export const testCron =new CronJob("*/10 * * * * *",handle);