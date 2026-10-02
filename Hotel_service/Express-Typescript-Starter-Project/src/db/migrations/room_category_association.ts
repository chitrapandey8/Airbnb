import { QueryInterface } from "sequelize";
///association between rooms and room category

module.exports = {
    async up(queryInterface: QueryInterface){
        await queryInterface.addConstraint('room',{
            type:'foreign key',
            name:'room_categories_fkey_constraint',
            fields:['room_category_id'],
            references:{
                table:'room_categories',
                field:'id'
            },
            onDelete:'CASCADE',
            onUpdate:'CASCADE'
        })
    },
    async down(queryInterface: QueryInterface){
      await queryInterface.removeConstraint('room', 'room_categories_fkey_constraint')
    }
}