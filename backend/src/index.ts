import { Hono } from "hono";
import { health } from "./health";

const app = new Hono({ strict: false });

app.route("/", health);

export default app;
