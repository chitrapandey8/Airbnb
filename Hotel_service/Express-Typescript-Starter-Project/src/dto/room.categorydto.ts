import { RoomType } from "../db/models/roomCategory";

export type createRoomCategory = {
    hotelId:number;
    price: number;
    roomType : RoomType
    roomCount:number;
}