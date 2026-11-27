import { DataTypes, QueryInterface, Sequelize } from 'sequelize';

export default
  {
    async up(queryInterface: QueryInterface) {
      await queryInterface.createTable("room_categories", {

        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
          allowNull: false
        },

        room_type: {
          type: DataTypes.ENUM('single', 'DOUBLE', 'FAMILY', 'DELUX', 'SUITE'),
          allowNull: false,
        },
        price: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        hotel_id: {
          type: DataTypes.INTEGER,
        },

        room_count: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },

        created_at: {
          type: 'TIMESTAMP',
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },

        updated_at: {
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
      await queryInterface.dropTable("room_categories");
    }

  };
