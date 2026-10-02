 export interface NotificationDto {
    to:string; //email address to the recipient
    subject:string; //subject of the mail
    templateid:string, //ID of the email template to use
    params:Record<string, any> //parameters to replace in the template 
 }

