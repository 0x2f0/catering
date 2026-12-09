import { Hono } from "hono";
import { isDbReachable } from "../lib/db";

export const health = new Hono().basePath("/health");

// checks the application is reachable.
health.get("/live", (c) =>
	c.json({
		msg: "Everything is fine!",
	}),
);

// checks all the resources are active and ok.
health.get("/ready", async (c) => {
	const dbStatus = await isDbReachable();

	if (dbStatus instanceof Error) {
		c.status(503);

		console.error({
			event: "DB",
			type: "error",
			error: dbStatus,
			message: "Database is not reachable!!",
		});

		return c.json({ msg: "[DB] status check failed" });
	}

	console.log({
		event: "DB",
		type: "success",
		message: "Database reached successfully!!",
	});

	return c.json({ msg: "Everything is fine" });
});
