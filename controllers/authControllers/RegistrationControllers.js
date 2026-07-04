const UserSchema = require("../../models/UserSchema");

const RegistrationControllers = async (req, res) => {
    const {name, email, password} = req.body;

    const errors = {}
    if(!name) {
        errors.name = "Name is required"
    }
    if(!email) {
        errors.email = "email is required"
    }
    if(!password) {
        errors.password = "password is required"
    }

    if(Object.keys(errors).length > 0) {
        return res.status(400).json({
            errors,
        })
    }
    
    const Users = await UserSchema.create({name, email, password})
    res.status(200).json(Users)
    
}

module.exports = RegistrationControllers;