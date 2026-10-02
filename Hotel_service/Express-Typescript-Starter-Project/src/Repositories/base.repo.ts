 //we want to use some common fucntion from hotel repo so we are creating some base repos

import { CreationAttributes, Model, ModelStatic, WhereOptions } from "sequelize";

//  class BaseRepo<T extends Model>{
//        constructor(Model model){
//         this.model = model;
//        }
//        async create(data){
//         return await this.model.create(data);
//        }
//  }

//why modelstatic
class BaseRepo <T extends Model>{
       protected model: ModelStatic<T>;
        
       //WHY WE WROTE MODELSTATICE WHAT WILL HAPPEN IF I WRITE T INPLACE OF IT
       //what model static does?
       constructor(model: ModelStatic<T>){    
        this.model = model;
       }

       async findById(id: number): Promise<T | null>{
         const record = await this.model.findByPk(id);
         if(!record){
            return null;
         }
         return record;
       }

       async findAll(): Promise<T[]>{
         const record = await this.model.findAll({})
         if(!record){
            return [];
         }
         return record;
       }

       async delete(WhereOptions: WhereOptions<T>): Promise<void>{   ///i want functions to be genric not any function specific
         const record = await this.model.destroy({
            where:{
                ...WhereOptions
            }
         });
         if(!record){
            throw new  Error(`Record not found for deletion with options ${JSON.stringify(WhereOptions)}`);
         }
         return;
       }
       
       async create(data: CreationAttributes<T>):Promise<T>{
        const record = await this.model.create(data);
        return record;
       }

       async update(id:number, data: Partial<T>): Promise<T | null>{
        const record = await this.model.findByPk(id);
        if(!record){
         throw new Error(`Record with id ${id} not found`);
        }
        Object.assign(record, data);
        await record.save();
        return record;
       }
}    
   
export default BaseRepo;
 //hotel is a model
 //room is a model
 //rooomcatogory is a model