const database = require(`../config/database`)
const {DataTypes} = require("sequelize")

const Usuario = database.define("Usuario", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true, 
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
	    unique: true

    },
    senha: {
        type: DataTypes.STRING,
        allowNull: false
    }
},
{
    tableName: 'usuario',
    timestamp: true
})

Usuario.sync({alter: true})

module.exports = Usuario