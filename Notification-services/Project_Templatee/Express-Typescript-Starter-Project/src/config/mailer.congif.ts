import nodemailer from "nodemailer";
import { serverConfig } from ".";

 //this sets up nodemailer trasporter , actual object reponsible for connecting to emails smtp server and sending emails, used by sendemail() service under the hood
const transporter = nodemailer.createTransport({
    service: 'gmail', //tells nodemailer to use gmails present smtp hosting,
    auth :{
        user: serverConfig.MAIL_USER,
        pass:serverConfig.MAIL_PASSWORD
    }
});
export default transporter;
