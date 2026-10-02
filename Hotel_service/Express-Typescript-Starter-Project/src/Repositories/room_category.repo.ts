import RoomCategory from "../db/models/roomCategory";
import { NotFoundError } from "../utils/errors/app.error";
import BaseRepo from "./base.repo";


class room_category_Repo extends BaseRepo<RoomCategory>{
   constructor(){
      super(RoomCategory);
   }
   
   async findAllByHotelId(hotelId: number) {
    const roomCategories = await this.model.findAll({
        where:{
            hotelId:hotelId,
            deletedAt:null
        }
    })
    if(!roomCategories || roomCategories.length === 0){
        throw new NotFoundError(`No Room Categories found for hotel with id ${hotelId}`)
    }
    return roomCategories;
   }
    
}

export default room_category_Repo;