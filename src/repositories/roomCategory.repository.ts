import RoomCategory from "../db/modeles/roomCategory.js";
import baseRepository from "./base.repository.js";

 class roomCategoryRepo extends baseRepository<RoomCategory> {
    constructor() {
        super(RoomCategory);
    }

}

export default roomCategoryRepo;