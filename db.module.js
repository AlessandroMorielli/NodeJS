import { Pool } from "pg";

/**
 *
 * @param {string} user
 * @param {string} password
 * @param {string} database
 * @returns {}
 */

export function dbConnection(user, password, database) {
    const pool = new Pool({
        user,
        host: 'localhost',
        database,
        password,
        port: 5432,
        max: 10
    });
    return pool.connect();
}

