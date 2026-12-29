import { eq } from "drizzle-orm";
import { db } from "../db/index.js"
import { usersTable } from "../db/schema/user.schema.js"
import bcrypt from "bcrypt"

import { generateToken } from "../ulist/generate.js";

//register
export const userRegister = async(req, res) => {
 try{

    const { fullName, email, password } = req.body;

    const existUser = await db.select().from(usersTable)
    .where(eq(usersTable.email, email)).limit(1);

    if(existUser.length > 0){
     throw new Error("Email already exists", 409)
    }


    const hashedPassword = await bcrypt.hash(password, 10)
   

    const [newUser] = await db.insert(usersTable).values({
     fullName,
     email,
     password: hashedPassword
    }).returning({
     id: usersTable.id,
     fullName: usersTable.fullName,
     email: usersTable.email
    });

    res.status(201).json({
     sucess: true,
     message: "user created successfully",
     data: newUser
    })

 }catch(error){
  console.log("error", error)
 }
}


//login

export const userLogin = async(req, res) => {
 try{

  const { email, password } = req.body

  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);

  if(!user){
    return res.status(401).json({
     message: "Invalid email or password"
    })
  }

  const isPassword = await bcrypt.compare(password, user.password);

  if(!isPassword){
     return res.status(401).json({
     message: "Invalid email or password"
    })
  }

  const token = generateToken(user.id);

  res.cookie("accessToken", token, {
   httpOnly: true,
   secure: true,
   sameSite: "lax",
   maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  

  res.status(200).json({
  sucess: true,
  message: "Login successfully",
  user: {
    id: user.id,
    fullName: user.fullName,
    email: user.email
  },

  token
  })

 }catch(error){
  console.log("error", error)
 }
}
