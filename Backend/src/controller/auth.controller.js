const userModel = require("../../src/model/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
    
    const {fullName, email, password}  = req.body;

    
    const isEmailAlreadyExist = await userModel.findOne({
        email
    });

    if(isEmailAlreadyExist) {
        return res.status(401).json({
            message: "email already exists"
        })
    };

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hash
    });

    const token = await jwt.sign({
        id:user._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    return res.status(201).json({
        message: "registered succesfully",
        user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email
        },
        token
    });

}

async function loginUser(req, res) {
    const {email, password} = req.body;

    const user = await userModel.findOne({
        email
    })
    .select("+password");

    if(!user) {
        return res.status(401).json({
            message: "user unvalid"
        })
    };

    const isValidPassword = await bcrypt.compare(password, user.password);

    if(!isValidPassword) {
       return res.status(401).json({
            message: "password unvalid"
        }) 
    };

    const token = await jwt.sign({
        id:user._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    return res.status(201).json({
        message: "Login Successfully",
        user: {
            id:user._id,
            fullname: user.fullName,
            email:user.email
        },
        token
    });
}

async function logOutUser(req, res) {
    res.clearCookie("token");

    return res.status(201).json({
        message: "logOut Successfully"
    });
}

async function profileUser(req, res) {
       const user = await userModel.findById(req.user.id);

       if(!user) {
        return res.status(402).json({
            message: "user not available"
        })
       };

       return res.status(201).json({
        message: "prfile created successfully",
        user: {
            id:user._id,
            email: user.email,
            fullName: user.fullName
        }
       });
}

module.exports = {registerUser, loginUser, logOutUser, profileUser};