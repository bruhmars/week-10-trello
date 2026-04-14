const jwt = require("jsonwebtoken"); 

function authMiddleware (req, res, next) {
    const token = req.headers.token; //jwt

    const decoded = jwt.verify(token, "trellossupersecret121322132password"); 
    const userId = decoded.userId; 
    if(userId){
        req.userId; //calling the next fun and modify it 
        next(); 
    } else {
        res.status(403).json({
            message: "token was incorrect"
        })
    }
}

module.exports = {
    authMiddleware: authMiddleware
}