const database = require(`../config/database`)
const {DataTypes} = require("sequelize")

const Tarefa = database.define("Tarefa", {  
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true, 
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
	    defaultValue: "Criado"
    }
},
{
    tableName: 'tarefa',
    timestamp: true,
})

Tarefa.sync({alter: true})

module.exports = Tarefa