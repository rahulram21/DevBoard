
import jwt from 'jsonwebtoken'

function authenticateToken(req, res, next){
    // check if returned jwt is valid and user exists before proceeding to any API calls
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if(!token) {
        return res.status(401).json({ error: 'User is not authenticated' });
    }
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
        if(err) {
            if(err.name === 'TokenExpiredError'){
                return res.status(401).json({ error: 'Token expired' });
            }
            return res.status(401).json({ error: 'Invalid token' });
        }
        req.authenticatedUser = decoded;
        next();
    });
}

export { authenticateToken };