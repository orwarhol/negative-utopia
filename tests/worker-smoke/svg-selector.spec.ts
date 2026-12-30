import { expect, test } from "@playwright/test";
import { svgoOptimizer } from "astro/config";

test("SVG optimization preserves selector-dependent styles and identifiers", async ({ page }) => {
	const input = `<svg xmlns="http://www.w3.org/2000/svg" id="scene" viewBox="0 0 10 10">
		<style>
			g.items > path[data-kind="primary"]:not([hidden]) { fill: red }
			g.items > path + path[data-kind="secondary"]:not(:first-child) { stroke: blue }
		</style>
		<g class="items">
			<path id="first" data-kind="primary" d="M0 0h1v1z"/>
			<path id="second" data-kind="secondary" d="M1 1h1v1z"/>
			<path id="hidden" data-kind="primary" hidden="" d="M2 2h1v1z"/>
		</g>
	</svg>`;
	const output = await svgoOptimizer({ plugins: ["inlineStyles"] }).optimize(input, "selector-fixture.svg");
	const svg = await page.evaluate((xml) => {
		const doc = new DOMParser().parseFromString(xml, "image/svg+xml");
		return {
			parseError: !!doc.querySelector("parsererror"),
			id: doc.documentElement.id,
			viewBox: doc.documentElement.getAttribute("viewBox"),
			first: doc.querySelector("#first")?.getAttribute("style"),
			second: doc.querySelector("#second")?.getAttribute("style"),
			hidden: doc.querySelector("#hidden")?.getAttribute("style"),
			styleNodes: doc.querySelectorAll("style").length,
		};
	}, output);

	expect(svg).toEqual({
		parseError: false,
		id: "scene",
		viewBox: "0 0 10 10",
		first: "fill:red",
		second: "stroke:blue",
		hidden: null,
		styleNodes: 0,
	});
});
