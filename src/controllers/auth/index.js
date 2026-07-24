
// const jwt = require('jsonwebtoken');


// jwt.sign(userDetails, process.env.ACCESS_TOKEN_SECRET)
import jwt from 'jsonwebtoken';
import userModel from "../../models/users.js";

async function createUser(req, res){
    const { name, username, password } = req.body;
    if(!name) {
        return res.status(400).json({ error: 'Name is required '});
    }
    if(!username) {
        return res.status(400).json({ error: 'Username is required for user creation'});
    }
    if(!password) {
        return res.status(400).json({ error: 'Password is required' });
    }
    try{
        const isExistingUsername  = await userModel.findOne({username});
        if(isExistingUsername?.username) {
            return res.status(400).json({ error: "username already exists" });
        }
        const user = await userModel.create(req.body);
        res.status(200).json(user);
    } catch (err) {
        console.error("Create User API error: ", err);
        res.status(500).json({ error: err.message });
    }
}

async function loginUser(req, res){
    try {
      const { username, password } = req.body;
      if (!username) {
        return res
          .status(400)
          .json({ error: "Username is required for user creation" });
      }
      if (!password) {
        return res.status(400).json({ error: "Password is required" });
      }
      const user = await userModel.findOne({ username });
      if (!user) {
        return res.status(401).json({ error: "Username was not found" });
      }
      if(user.password !== password) {
        return res.status(401).json({ error: "Incorrect password" });
      }
      const userObj = {
        username: user.username,
        id: user._id
      }
      const token = jwt.sign(userObj, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '24h' });
      res.status(200).json({
        user: { id: user._id, username: user.username },
        accessToken: token,
        message: "User fetched successfully",
      });
    } catch (error) {
        console.error('Login api error:', error);
        res.status(500).json({ error: "server error" });
    }
}

export { createUser, loginUser }