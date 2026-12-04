import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import generateTokens from "../utils/tokenGenerator.js";

const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Invalid data",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  console.log("hashedPassword:", hashedPassword);

  if (!hashedPassword) {
    return res.status(400).json({
      success: false,
      message: "Invalid data",
    });
  }

  try {
    const userAlreadyExist = await User.findOne({ email });

    if (userAlreadyExist) {
      return res.status(409).json({
        success: false,
        message: "User already exist",
      });
    }

    const response = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (!response) {
      return res.status(400).json({
        success: false,
        message: "Invalid request",
      });
    }

    res.status(201).json({
      success: true,
      message: "User created",
      name,
      email,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "invalid request",
    });
  }
  
  try {

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not exist",
    });
  }

  const encryptedPassword = await bcrypt.compare(password, user.password);
  if (!encryptedPassword) {
    return res.status(400).json({
      success: false,
      message: "invalid email or password",
    });
  }

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "invalid user",
      });
    }

const { accessToken, refreshToken } = generateTokens(user);
    // Set refresh token in database
    user.refreshToken = refreshToken;
    await user.save();

    // Set access token to clint in cookie
    res.cookie( "accessToken",accessToken, {
      httpOnly:true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 1000 * 60 * 15,
      path: "/"
    })

    // Set access token cookies
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    }

    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 1000 * 60 * 15, // 15 minutes
    })

     // 7. Set refresh token cookie
    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: "User loggedin successfully",
      id: user._id,
      name: user.name,
      email,
      accessToken
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const users = async (req, res) => {
  try {
    const list = await User.find();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: list,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const logout = async (req, res) =>{
  try{
    // Get refresh token from cookies
    const refreshToken = req.cookies.refreshToken;
    console.log("server logout")
    console.log("refreshToken",refreshToken)
    if(!refreshToken){
      return res.status(400).json({
        success:false,
        message: "Refresh token not found",
      })
    }

    // remove refresh token from database  
      const removedRefreshToken = await User.updateOne({refreshToken},{$set:{refreshToken:null}});

      if(!removedRefreshToken){
        return res.status(400).json({
          success:false,
          message: "Refresh token not removed from database",
        })
      }
 

     return res.status(200).json({
      success: true,
      message: "Logout successfully",
    });

  }catch(error){
     return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export { register, login, users, logout };
