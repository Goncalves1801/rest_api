const { Sequelize } = require("sequelize")

const {
    DB_ADAPTOR,
    DB_HOST,
    DB_PORT,
    DB_USER,
    DB_PASS,
    DB_DATABASE } = process.env 

const URI = `${DB_ADAPTOR}://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}/${DB_DATABASE}`

let database = new Sequelize(URI, {dialect: DB_ADAPTOR})

module.exports = database