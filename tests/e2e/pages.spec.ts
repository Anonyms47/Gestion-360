import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/departement",
  "/formations",
  "/formations/dsecg",
  "/formations/dut-gestion",
  "/vie-etudiante",
  "/actualites",
  "/evenements",
  "/projets",
  "/galerie",
  "/alumni",
  "/bpg",
  "/bpg/mandats/2026-2027",
  "/contact",
  "/recherche",
  "/recherche?q=finance",
  "/connexion",
  "/connexion/etudiant",
  "/connexion/alumni",
  "/connexion/bpg",
  "/mentions-legales",
  "/confidentialite",
  "/conditions",
];

for (const path of pages) {
  test(`${path} s'affiche sans erreur ni débordement`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.title()).toMatch(/Gestion 360/);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("les contenus inexistants ou non publiés renvoient une vraie 404", async ({ page }) => {
  for (const path of [
    "/page-qui-n-existe-pas",
    "/formations/inconnue",
    "/formations/licence-marketing", // brouillon
    "/actualites/exemple",
    "/evenements/exemple",
    "/alumni/portraits/exemple",
    "/connexion/admin",
  ]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("n'existe pas");
  }
});

test("les espaces privés redirigent vers la connexion, sans contenu simulé", async ({ page }) => {
  await page.goto("/espace/etudiant");
  await expect(page).toHaveURL(/\/connexion\/etudiant$/);
  await expect(page.getByText("Cet espace est en préparation.")).toBeVisible();
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
});

test("pages de connexion et recherche hors index", async ({ request }) => {
  const res = await request.get("/connexion");
  expect(res.headers()["x-robots-tag"]).toContain("noindex");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /connexion");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/formations/dsecg");
  expect(sitemap).not.toContain("/connexion");
  expect(sitemap).not.toContain("licence-marketing");
});

test("en-têtes de sécurité présents", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});
