
const S = require ('sequelize');
process.loadEnvFile("./.env.db")
const config = process.env;

const sequelize = new S (config.DB_HOST, null, null, {
    host : "localhost",
    dialect : "postgres",
    loggin: "false"

});

module.exports = sequelize;