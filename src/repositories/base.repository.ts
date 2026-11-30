import { Model, ModelStatic } from "sequelize";

export abstract class baseRepository<T extends Model> {

     protected model: ModelStatic<T>;

    constructor(model: ModelStatic<T>){
        this.model = model;
    }

    async findById(id: number): Promise<T | null> {
        const  record = await this.model.findByPk(id);
        if (!record){
            return null;
        }
        return record;
    }

      async findAll(): Promise<T[]> {
        const records = await this.model.findAll({});
        if (!records) {
            return [];
        }
        return records;
    }

}