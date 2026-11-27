import { DataTypes, QueryInterface } from 'sequelize';

export default
  {
      async up(queryInterface: QueryInterface) 
      {
         await queryInterface.createTable("room", {
          
          id: {
            type: DataTypes.INTEGER,
            autoIncrement:  true,
            primaryKey: true,
            allowNull: false
          }

          


          })

      },

      async down(queryInterface: QueryInterface) {

    }


  };
