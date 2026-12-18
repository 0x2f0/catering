import { Hono } from "hono";

export const auth = new Hono();

// only supports continue with google.
export const register = auth.post("/register", (c) => {
	// TODO: Take userName, profile, gid(google user id), email
	return c.json({ msg: "registered successfully!" });
});

export const login = auth.post("/login", (c) => {
	return c.json({ msg: "Loggined successfully!" });
});
