import { User } from "../usermodules/usermodel.js";
import bcrypt from 'bcrypt'
import { verify } from "./verify.js";
import jwt from "jsonwebtoken";
import otpGenerator from "otp-generator";
import sendEmail from "../utils/sendEmail.js";





export const register = async (req, res) => {
  try {
    const { FirstName, LastName, email, password } = req.body;

    if (!FirstName || !LastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const user = await User.findOne({ email });
    console.log("Searching email:", email);
    console.log("Found user:", user);

    if (user) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }
    const hashedpassword = await bcrypt.hash(password, 10)


    const newUser = await User.create({
      FirstName,
      LastName,
      email,
      password: hashedpassword,
    });


    const token = jwt.sign(
      { id: newUser._id },
      process.env.SECRET_KEY,
      { expiresIn: "10m" }
    );

    await verify(token, email);

    newUser.token = token;

    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyemail = async (req, res) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith("Bearer "))
      {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const token = authHeader.split(" ")[1]
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.SECRET_KEY)
    } catch (error) {
      if (error.name === TokenExpiredError) {
        return res.status(400).json({
          success: false,
          message: "expired token",
        });
      }
      return res.status(400).json({
        success: false,
        message: "token failed",
      });

    }
    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });

    }
    user.token = null;
    user.isVerified = true
    await user.save()
    return res.status(200).json({
      success: true,
      message: "success",
    });



  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "failed",
    });

  }
};

export const generateOTP = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'user not found',
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

console.log(otp);
    // const otp = otpGenerator.generate(6, {
    //   upperCase: false,
    //   lowerCaseAlphabets: false,
    //   specialChars: false
    // });
    user.otp= otp;
    user.otpExpiry=Date.now() + 5*60*1000;
    await user.save();

     await sendEmail(
      email,
      "OTP Verification",
      `Your OTP is ${otp}`
    );

    res.json({
        success: true,
        message: "OTP Generated",
    });
     

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
}

export const verifyOTP = async (req, res) => {

    try {

        const { email, otp } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                success:false,

                message:"User not found"

            });

        }

        if (Number(user.otp) !== Number(otp)) {

            return res.status(400).json({

                success:false,

                message:"Invalid OTP"

            });

        }

        if (user.otpExpiry < Date.now()) {

            return res.status(400).json({

                success:false,

                message:"OTP Expired"

            });

        }

        user.isVerified = true;

        user.otp = null;

        user.otpExpiry = null;

        await user.save();

        return res.status(200).json({

            success:true,

            message:"OTP Verified Successfully"

        });

    }

    catch(error){

        return res.status(500).json({

            success:false,

            message:error.message

        });

    }

}