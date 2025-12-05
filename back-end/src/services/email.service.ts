import nodemailer ,{ Transporter } from "nodemailer";
import  {config} from "../configs/config";
import fs from "node:fs/promises";
import path from "node:path";
import Handlebars from "handlebars";
import { IEmailData } from "../constants/email.constants";
class EmailService{
    private trasporter :Transporter;
    constructor(){
        this.trasporter = nodemailer.createTransporter({
       service :"gmail",
       auth:{
        user:config.EMAIL_USER,
          pass:config.EMAIL_PASSWORD,
       },
        });
    }


    private async _renderTemplate(templateName:string,context:Record<string,any>):Promise<string>{
 const layoutSource =await fs.readFile(
    path.join(process.cwd(),"src","templates","base.hbs"),
    "utf-8",

 );
 const layoutTemlate =Handlebars.compile(layoutSource);


 const template =   await fs.readFile(
    path.join(process.cwd(),"src","templates",`${templateName}.hbs`),
    "utf-8",
 );

 const childTemplate =Handlebars.compile(templateSource);
 const childHtml =childTemplate(context);
 layoutTemlate({body:childHtml});
    }

    public async sendEmail(to:string,emailData:IEmailData,context:Record<string,any>):Promise<void>{
        await this.trasporter.sendMail({
            to:"lizzaka2005@gmail.com",
            //subject:"Hello",
            subject:emailData.subject,
            html:await this._renderTemplate(emailData.template,context),
        });
    }
}

export const emailService = new  EmailService();

