import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";

export interface Env {
	catering_backend_db: D1Database;
}

export const db = drizzle(env.catering_backend_db);

export const isDbReachable = async (timeoutMs: number = 3000) => {
	const timeout = new Promise<never>((_, reject) =>
		setTimeout(() => {
			console.error({
				event: "DB_ERROR",
				error: "Database Timeout!!",
			});

			reject(() => {
				return new Error("DB health check timed out");
			});
		}, timeoutMs),
	);

	try {
		await Promise.race([db.run(`SELECT 1`), timeout]);
		return true;
	} catch (e) {
		console.error({
			event: "DB_ERROR",
			error: e,
			message: "Database is not reachable!!",
		});
		return new Error(`Something went wrong while checking DB reachability, ${JSON.stringify(e)}`);
	}
};
