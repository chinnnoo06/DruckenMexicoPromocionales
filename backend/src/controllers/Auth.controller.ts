import type { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/Auth.service";
import { TLoginDto, TRegisterDto } from "../types/auth/auth.dtos";
import { IS_DEV } from "../config/env";

export class AuthController {

    static register = async (req: Request<{}, unknown, TRegisterDto>, res: Response, next: NextFunction) => {
        if (!IS_DEV) {
            return res.status(404).end()
        }

        const params = req.body;

        try {
            await AuthService.register(params)

            return res.status(201).json({
                status: "success",
                message: "Usuario registrado exitosamente"
            });
        } catch (error) {
            console.log("Error creating account");
            next(error)
        }
    }
    
    static login = async (req: Request<{}, unknown, TLoginDto>, res: Response, next: NextFunction) => {
        const params = req.body;

        try {
            const sessionInfo = await AuthService.login(params)

            return res.status(200).json({
                status: "success",
                message: "Login con exito",
                token: sessionInfo.token
            });
        } catch (error) {
            console.log("Error al iniciar sesión", error);
            next(error)
        }
    }

    // Si el middleware auth() dejó pasar la petición, la sesión es válida.
    static checkAuth = (req: Request, res: Response) => {
        return res.status(200).json({
            status: "success"
        });
    }
}
