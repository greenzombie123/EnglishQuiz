import { Router } from "express";
import { createClass, getCreateClassPage } from "./class.controller.js";
export const classRouter = Router();
classRouter.get("/", getCreateClassPage);
classRouter.post("/", createClass);
//# sourceMappingURL=class.route.js.map