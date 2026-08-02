import React from 'react'
// import card from 
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react";
import { useEffect } from "react";
import { Label } from "@/components/ui/label"
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
// import "./pages/Verify" from "src/App.jsx".
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const login = () => {
    const navigate = useNavigate();
    const [showpassword, setshowpassword] = useState(false)
    const [formdata, setformdata] = useState({
        FirstName: "",
        LastName: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setformdata((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const submitHandler = async (e) => {
        e.preventDefault()
        console.log(formdata);
        try {
            const res = await axios.post('http://localhost:5000/api/v1/user/register', formdata)
            if (res.data.success) {
                await axios.post(
                    "http://localhost:5000/api/v1/user/generateOTP",
                    {
                        email: formdata.email,
                    }
                );

                navigate("/verify-email");
            }
        }
        catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        axios.get("http://localhost:5000/")
            .then((res) => console.log(res.data))
            .catch((err) => console.log(err));
    }, []);




    return (
        <div>
            <Card className="w-full max-w-sm margin-200 bg-pink-100">
                <CardHeader>
                    <CardTitle>Create your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                    <CardAction>
                        <Link to="/login">
                            <Button variant="link">
                                Login
                            </Button>
                        </Link>
                    </CardAction>
                </CardHeader>
                <CardContent>

                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="FirstName">FirstName</Label>
                            <Input
                                id="FirstName"
                                name="FirstName"
                                type="text"
                                placeholder="John"
                                value={formdata.FirstName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="LastName">LastName</Label>
                            <Input
                                id="LastName"
                                type="text"
                                placeholder=""
                                name="LastName"
                                value={formdata.LastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="m@example.com"
                                value={formdata.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="grid gap-2">

                            <div className="flex items-center justify-between">

                                <Label htmlFor="password">
                                    Password
                                </Label>

                                {/* <Link
                                    to="/forgot-password"
                                    className="text-sm text-purple-600 hover:underline"
                                >
                                    Forgot Password?
                                </Link> */}

                            </div>

                            <Input
                                id="password"
                                name="password"
                                type={showpassword ? "text" : "password"}
                                value={formdata.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                            />

                        </div>
                    </div>

                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button onClick={submitHandler} type="submit" className="w-full">
                        Signup
                    </Button>

                </CardFooter>
            </Card>



        </div>
    );
}

export default login
