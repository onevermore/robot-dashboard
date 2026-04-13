import api from "../../instance.ts";
import type {LoginBody, TokenData} from "./types.ts";


export const login = (data: LoginBody) =>
    api.post<TokenData>("/auth/login", data)