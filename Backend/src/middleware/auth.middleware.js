const jwt = require("jsonwebtoken");

async function authUserProfileMiddleware(req, res, next) {
    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json({
            message: "unauthorized token"
        })
    };

    try{
           const decoded = jwt.verify(token, process.env.JWT_SECRET);

           req.user = decoded;

           next()

    }catch (error) {
        return res.status(401).json({
            message: "unauthorized"
        })

    };

}

async function authCaptainMiddleware(req, res, next) {
    const token = req.cookies.token;

       if(!token) {
        return res.status(401).json({
            message: "unauthorized token"
        })
    };

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.captain = decoded;

    next()
    } catch(error) {
        return res.status(401).json({
            message: "unauthorized"
        })
    };


}

module.exports = {authUserProfileMiddleware, authCaptainMiddleware};