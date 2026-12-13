import { expect, test, type Page } from "@playwright/test";

const origin = "https://negativeutopia.org";

async function xmlValues(page: Page, path: string, selector: string) {
	const response = await page.request.get(path);
	expect(response.status(), path).toBe(200);
	return page.evaluate(({ xml, selector }) => {
		const document = new DOMParser().parseFromString(xml, "application/xml");
		if (document.querySelector("parsererror")) throw new Error("Invalid XML");
		return Array.from(document.querySelectorAll(selector), (node) => node.textContent?.trim() ?? "");
	}, { xml: await response.text(), selector });
}

test("canonical and RSS links use the public origin", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/");

	const links = await xmlValues(page, "/rss.xml", "channel > link, item > link, item > guid[isPermaLink=true]");
	expect(links).toContain(origin + "/");
	for (const link of links) expect(new URL(link).origin, link).toBe(origin);
});

test("the sitemap index and its page URLs use the public origin", async ({ page }) => {
	const maps = await xmlValues(page, "/sitemap-index.xml", "sitemapindex > sitemap > loc");
	expect(maps.length).toBeGreaterThan(0);

	const pages: string[] = [];
	for (const link of maps) {
		const url = new URL(link);
		expect(url.origin).toBe(origin);
		// Fetch the generated child from the local Worker, never the live site.
		pages.push(...await xmlValues(page, url.pathname, "urlset > url > loc"));
	}
	expect(pages).toContain(origin + "/");
	for (const link of pages) expect(new URL(link).origin, link).toBe(origin);
});
