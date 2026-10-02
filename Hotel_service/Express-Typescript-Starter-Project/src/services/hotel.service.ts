import { createHotelDTO } from "../dto/hotel.dto";
import { HotelRepo} from "../Repositories/hotel.repository";

const hotelRepo = new HotelRepo();

export async function createHotelService(hotelData: createHotelDTO) {
    const hotel = await hotelRepo.create(hotelData);
    return hotel;
}

export async function getHotelByIdService(id : number) {
    const hotel = await hotelRepo.findById(id);
    return hotel;
    
}

export async function getAllHotelServics() {
    const hotels = await hotelRepo.findAll();
    return hotels;
}

export async function deleteHotelService(id:number) {
    const response = await hotelRepo.softdelete(id);
    return response;
    
}