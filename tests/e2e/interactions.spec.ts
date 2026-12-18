import { expect, test } from "@playwright/test";

test("menu mobile : ouverture, navigation, Échap", async ({ page, isMobile }) => {
  test.skip(!isMobile, "menu mobile uniquement");
  await page.goto("/");
  const open = page.getByRole("button", { name: /menu/i });
  await open.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await dialog.getByRole("link", { name: /Formations/ }).click();
  await expect(page).toHaveURL(/\/formations$/);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("navigation desktop et état actif", async ({ page, isMobile }) => {
  test.skip(isMobile, "navigation desktop");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: /principale/i });
  await nav.getByRole("link", { name: "Le BPG" }).click();
  await expect(page).toHaveURL(/\/bpg$/);
  await expect(nav.getByRole("link", { name: "Le BPG" })).toHaveAttribute("aria-current", "page");
});

test("formations : recherche, filtres, réinitialisation, état vide", async ({ page }) => {
  await page.goto("/formations");
  const search = page.getByLabel("Nom ou sigle");
  await search.fill("descaf");
  await expect(page.getByRole("link", { name: /DESCAF/ }).first()).toBeVisible();
  await expect(page).toHaveURL(/q=descaf/);
  await search.fill("astrophysique");
  await expect(page.getByText(/Aucune formation/i)).toBeVisible();
  await page.getByRole("button", { name: /Réinitialiser/i }).first().click();
  await expect(search).toHaveValue("");
});

test("formations : comparer deux formations", async ({ page }) => {
  await page.goto("/formations");
  const boxes = page.getByRole("checkbox", { name: /^Comparer/ });
  await boxes.nth(0).check();
  await boxes.nth(1).check();
  await page.getByRole("button", { name: /^Comparer/ }).last().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("table")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("formations : exploration par ambition", async ({ page }) => {
  await page.goto("/formations");
  await page.getByRole("button", { name: "Par ambition" }).click();
  await page.getByRole("radio", { name: /audit/i }).check();
  await expect(page).toHaveURL(/ambition=audit/);
});

test("recherche publique : sigle, accents, aucun résultat", async ({ page }) => {
  await page.goto("/recherche");
  await page.getByRole("searchbox").fill("D.S.E.C.G");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("link", { name: /DSECG/ }).first()).toBeVisible();
  await page.goto("/recherche?q=evenements");
  await expect(page.getByRole("link", { name: /^Événements À venir/ })).toBeVisible();
  await page.goto("/recherche?q=zzzz");
  await expect(page.getByText("Rien ne correspond, pour l'instant.")).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: "DSECG", exact: true })).toBeVisible();
});

test("contact : erreurs claires, puis refus honnête faute de canal", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByText("La réception des messages n'est pas encore activée.")).toBeVisible();
  await page.getByRole("button", { name: "Envoyer" }).click();
  await expect(page.getByText("Quelques champs sont à corriger avant l'envoi.")).toBeVisible({ timeout: 10_000 });

  await page.waitForTimeout(2600);
  await page.getByLabel("Nom", { exact: true }).fill("Test Automatique");
  await page.getByLabel("E-mail", { exact: true }).fill("test@example.com");
  await page.getByRole("radio", { name: "Visiteur" }).check();
  await page.getByLabel("Objet").selectOption("suggestion");
  await page.getByRole("textbox", { name: "Message" }).fill("Message de test automatique, à ne pas transmettre.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Envoyer" }).click();
  await expect(page.getByText("Ton message n'a pas été envoyé.")).toBeVisible();
  await expect(page.getByText("Message reçu.")).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue(/Message de test automatique/);
});

test("navigation clavier : lien d'évitement", async ({ page, isMobile }) => {
  test.skip(isMobile, "clavier");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Aller au contenu" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contenu")).toBeFocused();
});

test("BPG : filtrer la feuille de route par univers", async ({ page }) => {
  await page.goto("/bpg");
  const group = page.getByRole("group", { name: "Filtrer par univers" });
  const all = group.getByRole("button", { name: /^Tout/ });
  await expect(all).toHaveAttribute("aria-pressed", "true");
  const entrepreneuriat = group.getByRole("button", { name: /Entrepreneuriat/ });
  await entrepreneuriat.click();
  await expect(entrepreneuriat).toHaveAttribute("aria-pressed", "true");
  const roadmap = page.locator("#feuille-de-route");
  await expect(roadmap.getByText("Lancement du projet entrepreneuriat")).toBeVisible();
  await expect(roadmap.getByText("Tournoi de football")).toHaveCount(0);
  await entrepreneuriat.click();
  await expect(all).toHaveAttribute("aria-pressed", "true");
  await expect(roadmap.getByText("Tournoi de football")).toBeVisible();
});

test("raccourci « / » : ouvre la recherche", async ({ page, isMobile }) => {
  test.skip(isMobile, "clavier");
  await page.goto("/bpg");
  await page.keyboard.press("/");
  await expect(page).toHaveURL(/\/recherche$/);
  await expect(page.getByRole("searchbox")).toBeFocused();
});

test("accueil : sommaire de page et aperçu des domaines", async ({ page, isMobile }) => {
  test.skip(isMobile, "grand écran");
  await page.goto("/");
  const rail = page.getByRole("navigation", { name: "Sommaire de la page" });
  // Le sommaire n'apparaît qu'une fois la couverture passée.
  await expect(rail).toBeHidden();
  await page.locator("#adn").scrollIntoViewIfNeeded();
  await expect(rail).toBeVisible();
  await rail.getByRole("link", { name: "Trouve ta voie" }).click();
  await expect(page).toHaveURL(/#trouve-ta-voie$/);
  await expect(rail.getByRole("link", { name: "Trouve ta voie" })).toHaveAttribute("aria-current", "location");
  await page.getByRole("link", { name: /Ressources humaines/ }).first().hover();
  await expect(page.locator("#trouve-ta-voie").getByText("GRH", { exact: true })).toBeVisible();
});

test("grand livre : filtres, rapprochement, lien direct, renvoi vers la fiche", async ({ page }) => {
  await page.goto("/formations/registre");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("grand livre");
  const rows = page.locator(".ledger-rows > li");
  await expect(rows).toHaveCount(35);

  await page.getByRole("button", { name: /^Doublon/ }).click();
  await expect(rows).toHaveCount(1);
  await page.locator("#rec-21 summary").click();
  await expect(page.getByText("Doublon de l'entrée n° 3")).toBeVisible();
  await page.getByRole("link", { name: "Lire la fiche DESCAF" }).click();
  await expect(page).toHaveURL(/\/formations\/descaf$/);
  await expect(page.getByText("Dans le grand livre")).toBeVisible();

  await page.goto("/formations/registre#rec-07");
  await expect(page.locator("#rec-07")).toHaveAttribute("open", "");
  await expect(page.locator("#rec-07").getByText("Écart relevé")).toBeVisible();

  await page.getByLabel("Intitulé, sigle ou numéro").fill("zzzz");
  await expect(page.getByText("Aucune entrée ne correspond.")).toBeVisible();
  await page.getByRole("button", { name: "Réinitialiser" }).click();
  await expect(rows).toHaveCount(35);
});

test("formations : escalier des niveaux, parcours et fiche suivante", async ({ page, isMobile }) => {
  await page.goto("/formations");
  const stairs = page.locator(".stairs");
  await expect(stairs.getByText("Bac+5")).toBeVisible();
  const dgc = stairs.getByRole("link", { name: /^DGC/ });
  if (isMobile) await dgc.focus();
  else await dgc.hover();
  await expect(page.getByText("DGC mène vers DSGC et Master CCA.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Avec des classes cette année" })).toBeVisible();

  await page.goto("/formations/dgc");
  const route = page.getByRole("region", { name: "Sa place dans le cursus" });
  await expect(route.getByRole("link", { name: /^DST CGO/ })).toBeVisible();
  await route.getByRole("link", { name: /^DSGC/ }).click();
  await expect(page).toHaveURL(/\/formations\/dsgc$/);
  const next = page.getByRole("navigation", { name: "Autres formations" }).getByRole("link", { name: /Formation suivante/ });
  await next.click();
  await expect(page).not.toHaveURL(/\/formations\/dsgc$/);
});

test("vie étudiante : couverture, saison par univers, page blanche", async ({ page }) => {
  await page.goto("/vie-etudiante");
  const sommaire = page.getByRole("navigation", { name: "Sommaire du magazine" });
  await expect(sommaire.getByRole("link")).toHaveCount(4);
  await page.getByRole("link", { name: /rendez-vous au programme 2027/ }).click();
  await expect(page).toHaveURL(/#saison$/);
  const saison = page.locator("#saison");
  const competitions = saison.getByRole("button", { name: /Compétitions/ });
  await competitions.click();
  await expect(competitions).toHaveAttribute("aria-pressed", "true");
  await expect(saison.getByText("Compétitions : 3 rendez-vous prévus, d'avril à juin.")).toBeVisible();
  // Rien n'est retiré : les autres rendez-vous restent dans la page.
  await expect(saison.getByText("Ateliers CV")).toBeAttached();
  await competitions.click();
  await expect(saison.getByRole("button", { name: /Toute la saison/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: /Cette page attend ton premier article/ })).toBeVisible();
});
