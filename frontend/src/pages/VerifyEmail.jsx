
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
Card,
CardContent,
CardDescription,
CardFooter,
CardHeader,
CardTitle,
} from "@/components/ui/card";

const VerifyEmail=()=>{

const navigate=useNavigate();

const location=useLocation();

const email=location.state?.email;

const [otp,setOtp]=useState("");

const [loading,setLoading]=useState(false);

const verifyOTP=async()=>{

if(otp.length!==6){

alert("Enter valid OTP");

return;

}

try{

setLoading(true);

const res=await axios.post(

"http://localhost:5000/api/v1/user/verifyOTP",

{

email,

otp:Number(otp)

}

);

alert("✅ Email Verified Successfully");

navigate("/login");

}

catch(error){

alert(

error.response?.data?.message ||

"❌ Invalid OTP"

);

}

finally{

setLoading(false);

}

};

const resendOTP=async()=>{

try{

await axios.post(

"http://localhost:5000/api/v1/user/generateOTP",

{

email

}

);

alert("OTP Sent Again");

}

catch(error){

alert("Unable to resend OTP");

}

};

return(

<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-white">

<Card className="w-[420px]">

<CardHeader>

<CardTitle className="text-3xl">

Verify Email

</CardTitle>

<CardDescription>

Enter the 6 digit OTP sent to

<br/>

<b>{email}</b>

</CardDescription>

</CardHeader>

<CardContent>

<Input

placeholder="Enter OTP"

value={otp}

onChange={(e)=>setOtp(e.target.value)}

maxLength={6}

/>

</CardContent>

<CardFooter className="flex flex-col gap-4">

<Button

className="w-full"

onClick={verifyOTP}

disabled={loading}

>

{

loading?

"Verifying..."

:

"Verify OTP"

}

</Button>

<Button

variant="outline"

className="w-full"

onClick={resendOTP}

>

Resend OTP

</Button>

</CardFooter>

</Card>

</div>

);

};

export default VerifyEmail;