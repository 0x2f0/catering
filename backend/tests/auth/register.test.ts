import { auth } from "../../src/auth";
import { describe, expect, test } from "bun:test";

describe("Testing user Register routes", () => {
	test("Register", async () => {
		const response = await auth.request("/register", {
			method: "POST",
		});

		const data = await response.json();
		expect(JSON.stringify(data)).toEqual(JSON.stringify({ msg: "registered successfully!" }));
	});
});
