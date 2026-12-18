import { Hono } from "hono";
import { health } from "./health";
import { users } from "./users";
import { auth } from "./auth";

const app = new Hono({ strict: false });
const webApp = app.basePath("/app");
const api = app.basePath("/api/v1");

app.get("/", (c) => c.redirect("/app"));

webApp.get("/", (c) => {
	return c.render("<h1>Yoo!!</h1>");
});

api.route("/health", health);
api.route("/auth", auth);

api.route("/users", users);

export default app;
