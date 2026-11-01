import "./src/config/env.js";

const connection = {
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
};

export default {
    development: {
        client: "mysql2",
        connection,
        migrations: {
            directory: "./src/database/migrations",
            extension: "js"
        },
        seeds: {
            directory: "./src/database/seeds",
            extension: "js"
        }
    }
};