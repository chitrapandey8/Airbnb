import fs from 'fs/promises';
import path from 'path';
import Handlebars from 'handlebars';
import { InternalServerError } from '../utils/errors/app.error';


export async function renderMailTemplate(templateid: string, params: Record<string, any>): Promise<string> {
    const templatePath = path.join(__dirname, 'mailers', `${templateid}.hbs`);

    try{
        const content = await fs.readFile(templatePath, 'utf-8');
        const finalTemplate = Handlebars.compile(content);
        return finalTemplate(params);
    }catch(error){
        throw new InternalServerError(`Template not found: ${templateid}`)
    }
}


