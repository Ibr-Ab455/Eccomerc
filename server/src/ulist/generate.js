import jwt from "jsonwebtoken"

const scret = process.env.JWT_SECRET_KEY

if(!scret){
 throw new Error("JWT_SECRET is not configured");
}

export const generateToken = (userId) => {
 return jwt.sign({id: userId}, scret, {
  expiresIn: "7"
 })
}