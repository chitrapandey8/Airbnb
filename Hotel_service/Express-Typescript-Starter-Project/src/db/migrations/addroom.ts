import { DataTypes, QueryInterface } from "sequelize"
import sequelize from "../models/sequelize";
module.exports = {
    async up(queryInterface: QueryInterface){
     await queryInterface.createTable('room', {
        id:{
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey:true
        },
        hotel_id:{
            type:DataTypes.INTEGER
        },
        room_category_id: {
            type:DataTypes.INTEGER
        },
        room_no:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        date_of_availability:{
            type:DataTypes.DATE,
            allowNull:false
        },
        price:{
            type:DataTypes.INTEGER
        },
        created_at:{
            type:DataTypes.DATE,
            allowNull: false,
            defaultValue: sequelize.literal("CURRENT_TIMESTAMP")
        },
        updated_at:{
            type:DataTypes.DATE,
            allowNull:false,
            defaultValue:sequelize.literal("CURRENT_TIMESTAMP")
        },
        deleted_at:{
            type:DataTypes.DATE,
            defaultValue:null
        },
        booking_id:{
            type:DataTypes.INTEGER
        }
     })
    },
    async down(queryInterface: QueryInterface){
      await queryInterface.dropTable('room');
    }
}
