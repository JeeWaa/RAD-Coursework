/*
// get all user
import express from "express";
import UserModel from "../models/user.model.js";
import CustomResponse from "../dtos/custom.response.js";
import * as SchemaTypes from "../types/SchemaTypes.js";
import jwt, {Secret} from "jsonwebtoken";
import process from "process";
import bcrypt from "bcryptjs";

export const getAllUser = async (req: express.Request, res: express.Response) => {

    try {
        let users = await UserModel.find();
        res.status(200).send(
            new CustomResponse(200, "Users are found successfully", users)
        );
    } catch (error) {
        res.status(100).send("Error")
    }
}

// create new user
export const createNewUser = async (req: express.Request, res: express.Response) => {
    try {
        const req_body: any = req.body;

        await bcrypt.hash(req_body.password, 8, async function (err, hash) {
            if (err) {
                res.status(100).send(
                    new CustomResponse(100, "Something went wrong.")
                )
            }
            const userModel = new UserModel({
                username: req_body.username,
                email: req_body.email,
                password: hash
            })
            let user: SchemaTypes.Iuser | null = await userModel.save();

            if (user) {
                user.password = "";
                res.status(200).send(
                    new CustomResponse(200, "User created successfully....!", user)
                )
            } else {
                res.status(100).send(
                    new CustomResponse(100, "Something went wrong.")
                )
            }
        })

    } catch (error) {
        console.error(error);
        res.status(100).send("Error");
    }
}



// auth

// export const authUser = async (req: express.Request, res: express.Response) => {

//     console.log("----called", req.body.email, "----", req.body.password);

//     try {
//         const { email, password } = req.body;

//         // Validate input
//         if (!email || !password) {
//             return res.status(400).send(
//                 new CustomResponse(400, "Email and password are required")
//             );
//         }

//         let user: SchemaTypes.Iuser | null = await UserModel.findOne({ email });

//         if (user) {
//             let isMatch = await bcrypt.compare(password, user.password);

//             if (isMatch) {
//                 // Remove password from user object
//                 const userWithoutPassword = { ...user.toObject(), password: "" };

//                 const expiresIn = '1w';

//                 jwt.sign(
//                     { user: userWithoutPassword },
//                     process.env.SECRET as Secret,
//                     { expiresIn },
//                     (err: any, token: any) => {
//                         if (err) {
//                             console.error("JWT Error:", err);
//                             return res.status(500).send(
//                                 new CustomResponse(500, "Token generation failed")
//                             );
//                         } else {
//                             let res_body = {
//                                 user: userWithoutPassword,
//                                 accessToken: token
//                             };

//                             return res.status(200).send(
//                                 new CustomResponse(200, "Access granted", res_body)
//                             );
//                         }
//                     }
//                 );

//                 // return res.status(200).send(
//                 //                 new CustomResponse(200, "Access granted")
//                 //             );

//             } else {
//                 return res.status(401).send(
//                     new CustomResponse(401, "Invalid credentials")
//                 );
//             }
//         } else {
//             return res.status(404).send(
//                 new CustomResponse(404, "User not found")
//             );
//         }

//     } catch (error) {
//         console.error("Auth error:", error);
//         return res.status(500).send(
//             new CustomResponse(500, "Internal server error")
//         );
//     }
// };


export const authUser = async (req: express.Request, res: express.Response) => {
    console.log("--------authUser--------");

    console.log("----called" + req.body.email + "----called" + req.body.password);

    try {

        console.log("----1----");

        let request_body = req.body
        // email, password

        let user: SchemaTypes.Iuser | null = await UserModel.findOne({email: request_body.email});
        if(user) {

            console.log("----2----");

            let isMatch = await bcrypt.compare(request_body.password, user.password)

            if(isMatch) {

                console.log("----3----");

                // token gen
                user.password = "";

                const expiresIn = '1w';

                // jwt.sign({user}, process.env.SECRET as Secret, {expiresIn}, (err: any, token: any) => {

                //     console.log("----jwt----1----");

                //     if(err) {
                //         console.log("----jwt----2----");
                //         res.status(100).send(
                //             new CustomResponse(100, "Someting went wrong")
                //         );
                //     } else {
                //         console.log("----jwt----3----");

                //         let res_body = {
                //             user: user,
                //             accessToken: token
                //         }

                //         res.status(200).send(
                //             new CustomResponse(200, "Access", res_body)
                //         );
                //     }

                // })

                res.status(200).send(
                            new CustomResponse(200, "Access")
                        );



            } else {
                res.status(401).send(
                    new CustomResponse(401, "Invalid credentials")
                );
            }
        } else {
            res.status(404).send(
                new CustomResponse(404, "User not found")
            );
        }

    } catch (error) {

        console.log("----error----");

        res.status(100).send("Error");
    }

    console.log("----end----");
}





export const updateUser = async (req: express.Request, res: express.Response) =>{
    try {
        const userId = req.params.userId;
        const req_body: any = req.body;


        let user: SchemaTypes.Iuser | null = await UserModel.findById(userId);

        if (user) {

            user.username = req_body.username || user.username;
            user.email = req_body.email || user.email;


            if (user) {
                user.password = "";
                res.status(200).send(
                    new CustomResponse(200, "User created successfully....!", user)
                )
            } else {
                res.status(100).send(
                    new CustomResponse(100, "Something went wrong.")
                )
            }


            let updatedUser: SchemaTypes.Iuser | null = await user.save();

            if (updatedUser) {
                updatedUser.password = "";
                res.status(200).send(new CustomResponse(200, "User updated successfully", updatedUser));
            } else {
                res.status(500).send(new CustomResponse(500, "Internal Server Error"));
            }
        } else {
            res.status(404).send(new CustomResponse(404, "User not found"));
        }
    } catch (error) {
        console.error(error);
        res.status(500).send(new CustomResponse(500, "Internal Server Error"));
    }

}

*/


// get all user
import express from "express";
import UserModel from "../models/user.model.js";
import CustomResponse from "../dtos/custom.response.js";
import * as SchemaTypes from "../types/SchemaTypes.js";
import jwt, {Secret} from "jsonwebtoken";
import process from "process";
import bcrypt from "bcryptjs";

import dotenv from 'dotenv';
dotenv.config();

export const getAllUser = async (req: express.Request, res: express.Response) => {

    try {
        let users = await UserModel.find();
        res.status(200).send(
            new CustomResponse(200, "Users are found successfully", users)
        );
    } catch (error) {
        res.status(100).send("Error")
    }
}

// create new user
export const createNewUser = async (req: express.Request, res: express.Response) => {
    try {
        const req_body: any = req.body;

        await bcrypt.hash(req_body.password, 8, async function (err, hash) {
            if (err) {
                res.status(100).send(
                    new CustomResponse(100, "Something went wrong.")
                )
            }
            const userModel = new UserModel({
                username: req_body.username,
                email: req_body.email,
                password: hash
            })
            let user: SchemaTypes.Iuser | null = await userModel.save();

            if (user) {
                user.password = "";
                res.status(200).send(
                    new CustomResponse(200, "User created successfully....!", user)
                )
            } else {
                res.status(100).send(
                    new CustomResponse(100, "Something went wrong.")
                )
            }
        })

    } catch (error) {
        console.error(error);
        res.status(100).send("Error");
    }
}

// auth
export const authUser = async (req: express.Request, res: express.Response) => {

    console.log("--------------------authUser---------------------")

    try {

        console.log("--------------------01---------------------")

        let request_body = req.body;
        // email, password

        let user: SchemaTypes.Iuser | null = await UserModel.findOne({email: request_body.email});
        if(user) {

            console.log("--------------------02---------------------")

            let isMatch = await bcrypt.compare(request_body.password, user.password)

            if(isMatch) {

                console.log("--------------------03---------------------")

                // token gen
                user.password = "";

                const expiresIn = '1w';

                jwt.sign({user}, process.env.SECRET as Secret, {expiresIn}, (err: any, token: any) => {

                    console.log("--------------------04---------------------")
                    console.log(err)

                    if(err) {
                        console.log("--------------------05---------------------")

                        res.status(100).send(
                            new CustomResponse(100, "Something went wrong")
                        );
                    } else {
                        console.log("--------------------06---------------------")

                        let res_body = {
                            user: user,
                            accessToken: token
                        }

                        res.status(200).send(
                            new CustomResponse(200, "Access", res_body)
                        );
                    }

                })

                /*res.status(200).send(
                    new CustomResponse(200, "Access")
                );*/

            } else {
                res.status(401).send(
                    new CustomResponse(401, "Invalid credentials")
                );
            }
        } else {
            res.status(404).send(
                new CustomResponse(404, "User not found")
            );
        }

    } catch (error) {
        res.status(100).send("Error");
    }
}

export const updateUser = async (req: express.Request, res: express.Response) =>{
    try {
        const userId = req.params.userId;
        const req_body: any = req.body;

        let user: SchemaTypes.Iuser | null = await UserModel.findById(userId);

        if (user) {

            user.username = req_body.username || user.username;
            user.email = req_body.email || user.email;

            if (user) {
                user.password = "";
                res.status(200).send(
                    new CustomResponse(200, "User created successfully....!", user)
                )
            } else {
                res.status(100).send(
                    new CustomResponse(100, "Something went wrong.")
                )
            }

            let updatedUser: SchemaTypes.Iuser | null = await user.save();

            if (updatedUser) {
                updatedUser.password = "";
                res.status(200).send(new CustomResponse(200, "User updated successfully", updatedUser));
            } else {
                res.status(500).send(new CustomResponse(500, "Internal Server Error"));
            }
        } else {
            res.status(404).send(new CustomResponse(404, "User not found"));
        }
    } catch (error) {
        console.error(error);
        res.status(500).send(new CustomResponse(500, "Internal Server Error"));
    }
}
