const redis = require("../config/redis");
const userModel = require("../models/userModel");

async function getUsers() {

    // Check Redis

    const cachedUsers = await redis.get("users");

    if (cachedUsers) {

        console.log("Serving From Redis");

        return JSON.parse(cachedUsers);

    }

    console.log("Fetching From Database");

    const users = await userModel.getUsers();

    await redis.set(
        "users",
        JSON.stringify(users),
        {
            EX: 60
        }
    );

    return users;
}

module.exports = {
    getUsers
};