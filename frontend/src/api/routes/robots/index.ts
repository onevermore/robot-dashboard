import api from "../../instance.ts";
import type {Robot} from "./types.ts";


export const getRobots = () =>
    api.get<Robot[]>("/robots")

export const moveRobot = (id: number) =>
    api.post<Robot>(`/robots/${id}/move`)
