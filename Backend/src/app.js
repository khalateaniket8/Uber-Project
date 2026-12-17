const express = require("express");
const authRouter = require("./router/auth.router");
const cookieParser = require("cookie-parser");
const captainRouter = require("./router/captain.router");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}));

app.use(cookieParser());

app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/captain", captainRouter);

module.exports = app;