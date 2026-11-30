import { Model, ModelStatic } from "sequelize";

export abstract class baseRepository<T extends Model> {

     protected model: ModelStatic<T>;

    constructor(model: ModelStatic<T>){
        this.model = model;
    }

    async findId()

}