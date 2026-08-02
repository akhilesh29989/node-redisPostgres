const pool = require("../config/db");

async function getUsers() {

    const result = await pool.query(
        "SELECT * FROM employees ORDER BY emp_id"
    );

    return result.rows;
}

module.exports = {
    getUsers
};