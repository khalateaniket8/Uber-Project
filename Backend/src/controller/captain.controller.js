const captainModel = require("../model/captain.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerCaptain(req, res) {
    const {fullName, email, password, socketId, status, vehicle, location} = req.body;

    const {firstName, lastName} = fullName;
    const {color, plate, capacity, vehicleType} = vehicle;

    const isEmailAlreadyExist = await captainModel.findOne({
        email
    });

    if(isEmailAlreadyExist) {
        return res.status(401).json({
            message: "Email Invalid"
        })
    };

    const hash = await bcrypt.hash(password, 10);

    const captain = await captainModel.create({
        fullName: {
            firstName,
            lastName
        },
        email,
        password: hash,
        vehicle: {
            color,
            plate,
            capacity,
            vehicleType

        },

    });

    const token = jwt.sign({
        id: captain._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token);

    return res.status(201).json({
        message: "registered successfuly",
        captain: {
            id: captain._id,
            fullName: captain.fullName,
            email: captain.email,
            vehicle: captain.vehicle,
        },
        token
    });
}

async function loginCaptain(req, res) {
    const { email, password} = req.body;

    const captain = await captainModel.findOne({
        email
    })
    .select("+password");

    if(!captain) {
        return res.status(402).json({
            message: "invalid captain"
        })
    };

    const isValidPassword = await bcrypt.compare(password, captain.password);

    if(!isValidPassword) {
          return res.status(402).json({
            message: "invalid password"
        })
    };

    const token = jwt.sign({
        id:captain._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token);

   return res.status(201).json({
    message: "login Successfully",
    captain: {
        id: captain._id,
        fullName:captain.fullName,
        email: captain.email,
        vehicle: captain.vehicle
    },
    token
   });
}

async function logOutCaptain(req, res) {
    res.clearCookie("token");

    return res.status(201).json({
        message: "logOut succesfully",
    });
}

async function profileCaptain(req, res) {
    const captain = await captainModel.findById(req.captain.id);

    if(!captain) {
        return res.status(401).json({
            message: "unauthorized"
        })
    };

    return res.status(201).json({
        message: "profile created successfuly",
        captain: {
            id: captain._id,
            fullName:captain._fullName,
            email: captain.email,
            vehicle: captain.vehicle
        }
    });
}

module.exports = {registerCaptain, loginCaptain, logOutCaptain, profileCaptain};