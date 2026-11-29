import { Router } from "express";
import { getIndexPage } from "./home.controller.js";
const indexRouter = Router();
indexRouter.get("/a/a", (a, b, c) => {
    b.render("testing");
});
indexRouter.get("/", getIndexPage);
export default indexRouter;
//# sourceMappingURL=home.route.js.map