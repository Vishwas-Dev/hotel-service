import { DataTypes, QueryInterface, Sequelize } from 'sequelize';

export default
  {
    async up(queryInterface: QueryInterface) {
      await queryInterface.createTable("rooms", {

        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
          allowNull: false
        },

        room_category_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        hotel_id: {
          type: DataTypes.INTEGER,
           allowNull: true,
        },
        room_no: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },

        date_of_availability: {
          type: DataTypes.DATEONLY,
          allowNull: false,
        },

        booking_id: {
          type: DataTypes.INTEGER,
           allowNull: true,
        },

        created_at: {
          type: 'TIMESTAMP',
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },

        updated_at : {
          type: 'TIMESTAMP',
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
        },

        deleted_at: {
          type: 'TIMESTAMP',
          defaultValue: null,
        }

      })

    },

    async down(queryInterface: QueryInterface) {
      await queryInterface.dropTable("rooms");
    }

  };
