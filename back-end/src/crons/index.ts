import { removeOldTokensCron } from "../crons/remove-old-tokens";
//import { testCron } from "./test.crons";
import { spamCron } from "./spam.cron";

export const cronRunner =async ( ) =>{
removeOldTokensCron.start();
spamCron.start();
};