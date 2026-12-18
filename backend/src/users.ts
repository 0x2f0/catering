import { Hono } from "hono";

export const users = new Hono();

users.get("/", (c) => {
	//TODO: make sure the user is validated.
	// const userId;

	return c.json({
		users: [],
	});
});
