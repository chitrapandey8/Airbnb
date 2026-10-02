import { createRoomCategory } from "../dto/room.categorydto";
import { HotelRepo } from "../Repositories/hotel.repository";
import room_category_Repo from "../Repositories/room_category.repo";
import { NotFoundError } from "../utils/errors/app.error";


const roomService  =new room_category_Repo();
const hotelRepo = new HotelRepo();

export async function createRoomCategoryService(createRoom: createRoomCategory) {
    const roomCategory = await roomService.create(createRoom);
    return roomCategory;
}
export async function getRoomCatorgoryByIDService(id: number) {
    const roomcategory = await roomService.findById(id);
    return roomcategory;
}
export async function getAllRoomcategoryByIdService(hotelId:number) {
    //check if the if hotel exist or not
     const hotel  = await hotelRepo.findById(hotelId);
     if(!hotel){
        throw new NotFoundError(`hotel with id ${hotelId} not found`);
     }

    //find all room category by hotel id
    const roomCategories = await roomService.findAllByHotelId(hotelId);
    return roomCategories;

}

export async function deleteRoomCategoryService(id: number) {
     const roomCategory = await roomService.findById(id);
     if(!roomCategory){
        throw new NotFoundError(`Room category with id ${id} not found`);
     }

     await roomService.delete({id});
     return true;
}
