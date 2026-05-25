require('dotenv').config()

const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {

    const bearerAuth = req.headers.authorization;

     if (!bearerAuth || !bearerAuth.startsWith("Bearer")) {
        return res.status(401).json({
            error: "No token provided"
        });
    }

    const gent = bearerAuth.split(' ')[1];

    try {

        const tokenAuth = jwt.verify(
            gent,
            process.env.JWT_SECRET
        );

        req.user = tokenAuth;

        console.log("req.user token" , req.user);
        

        next();

    } catch (error) {

        return res.status(401).json({
            error: error.message
        });

    }
}

module.exports = protect