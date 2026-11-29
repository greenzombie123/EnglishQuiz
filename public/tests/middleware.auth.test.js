import { test } from "vitest";
import express from "express";
import request from "supertest";
import { isAuthenticated } from "../middleware/authenticate.js";
const app = express();
const mockRequest = (req, res, next) => {
    req.user = { username: "WOW", userType: "teacher" };
    next();
};
const mockFinalRequest = (req, res, next) => {
    res.sendStatus(200);
};
app.get('/', mockRequest, isAuthenticated, mockFinalRequest);
test("Checks if the user is already autheticated", async () => {
    await request(app).get("/").expect(200);
});
//# sourceMappingURL=middleware.auth.test.js.map