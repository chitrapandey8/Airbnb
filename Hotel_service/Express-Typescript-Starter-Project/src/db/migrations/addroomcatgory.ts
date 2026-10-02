import { DataTypes, ENUM, QueryInterface, Sequelize } from "sequelize";
import sequelize from "../models/sequelize";

module.exports = {
    async up(queryInterface:QueryInterface){
     await queryInterface.createTable('room_categories',{
        id:{
            type:DataTypes.INTEGER,
             autoIncrement: true,
             primaryKey:true
        },
        room_type:{
            type:ENUM('SINGLE','DOUBLE','FAMILY','DELUXE','SUITE'),
            allowNull:false
        },
        price: {
            type:DataTypes.INTEGER,
            allowNull:false
        },
        hotel_id:{
            type:DataTypes.INTEGER
        },
        room_count:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        created_at:{
            type:DataTypes.DATE,
            defaultValue:Sequelize.literal("CURRENT_TIMESTAMP"),
        },
        updated_at:{
            type:DataTypes.DATE,
            defaultValue:sequelize.literal("CURRENT_TIMESTAMP")
        },
        deleted_at:{
            type:DataTypes.DATE,
            defaultValue:null
        }
     })
    },
    async down(queryInterface: QueryInterface){
     await queryInterface.dropTable('room_categories');
    }
}