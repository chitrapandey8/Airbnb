import { QueryInterface } from "sequelize";

module.exports = {
    async up(queryInterface: QueryInterface){
       await queryInterface.addConstraint('room',{
        type:'foreign key',
        name:'room_fkey_constraint',
        fields:['hotel_id'],
        references:{
            table:'hotels',
            field:'id'
        },
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
       })
    },
    async down(queryInterface: QueryInterface){
     await queryInterface.removeConstraint('room', 'room_fkey_constraint')
    }
}