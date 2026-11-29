import request from "supertest";
import express from "express";
import { test } from 'vitest';
import views from "../dirNames.js";
import { getIndexPage } from "../features/home/home.controller.js";
const app = express();
app.set("views", views);
app.set("view engine", "ejs");
test("getIndexPage uses correct view", async () => {
    app.get("/", getIndexPage);
    await request(app).get('/').expect("Content-Type", /html/).expect(200);
});
//# sourceMappingURL=index.test.js.map