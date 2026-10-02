import Room from "../db/models/room";
import BaseRepo from "./base.repo";

class RoomRepo extends BaseRepo<Room>{
  constructor(){
    super(Room)
  }
}
export default RoomRepo;


//we  want to create a room when we are creating a room category
//bulk insert
//cron jobs
//cron tab file