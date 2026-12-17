const mongoose = require("mongoose");

const captainSchema = new mongoose.Schema({
    fullName: {
        firstName: {
            type: String,
            required: true
        },
        lastName: {
            type:String
        }
    },

    email: {
        type: String,
        required:[true, "E-mail is required"],
        unique: true,
        trim: true,
        lowercase: true,
    },

    password: {
        type: String,
        required: [true, "password is required"],
        minlength: [6, "password should be 6 character or long"],
        select: false
    },

    socketId: {
        type: String
    },

    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: "inactive"
    },

    vehicle: {
        color: {
            type: String,
            required: true
        },

        plate: {
            type: String,
            required: true
        },

        capacity: {
            type: Number,
            required: true
        },

        vehicleType: {
            type: String,
            required: true,
            enum: ['car', 'motorcycle', 'auto']
        }
    },
         
        location: {
            lat: {
                type: String
            },

            lng: {
                type: String
            }
        }

});

const captainModel = mongoose.model("captain", captainSchema);

module.exports = captainModel;