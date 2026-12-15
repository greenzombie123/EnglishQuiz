import { Router } from "express";
import { changeClass, createClass, getClasses, getCreateClassPage } from "./class.controller.ts";

export const classRouter = Router()

classRouter.get("/get", getClasses)

classRouter.get("/", getCreateClassPage)

classRouter.post("/change/:id", changeClass)

classRouter.post("/", createClass)