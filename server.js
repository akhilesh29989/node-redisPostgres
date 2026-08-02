// const express = require("express");
// require("dotenv").config();

// const app = express();

// const userRoutes = require("./routes/userRoutes");

// app.use(express.json());

// app.use("/users", userRoutes);

// app.listen(process.env.PORT, () => {
//     console.log(`Server Running on Port ${process.env.PORT}`);
// });

// app.js

function heavyCalculation() {
    let total = 0;

    for (let i = 0; i < 1e9; i++) {
        total += i;
    }

    return total;
}

console.log("Starting...");
heavyCalculation();
console.log("Finished");