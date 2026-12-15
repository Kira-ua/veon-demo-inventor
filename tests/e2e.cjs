// E2E ключових сценаріїв головної (Playwright з ~/.veon/tools). Запуск: node tests/e2e.cjs http://localhost:4321/
const { chromium } = require("C:/Users/aser1/.veon/tools/node_modules/playwright");
const url = process.argv[2];
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  // desktop
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(url); await p.waitForTimeout(400);
  ok((await p.locator("h1").count()) === 1 && (await p.locator("h1").innerText()).replace(/\s+/g, " ").trim() === "STEM-школа для дітей від 1 до 16 років", "one H1, exact text");
  ok(await p.evaluate(() => document.documentElement.lang === "uk"), "lang=uk");
  const ids = await p.evaluate(() => ["hero","kursy","zapys","yak-navchayemo","formaty","merezha","footer"].map(i => !!document.getElementById(i)));
  ok(ids.every(Boolean), "section ids present");
  ok(await p.locator("#tab-6-10[aria-selected=true]").count() === 1 && await p.locator("#grupa-1-6").isHidden(), "default tab 6-10");
  await p.click(".hero [data-pick-group='1-6']"); await p.waitForTimeout(700);
  ok(await p.locator("#tab-1-6[aria-selected=true]").count() === 1 && await p.locator("#grupa-1-6").isVisible(), "hero segment opens tab 1-6");
  await p.focus("#tab-1-6"); await p.keyboard.press("ArrowRight");
  ok(await p.locator("#tab-6-10[aria-selected=true]").count() === 1, "arrow key switches tab");
  await p.click("[data-city='lviv']"); await p.waitForTimeout(300);
  ok(await p.locator("#misto-lviv").isVisible() && await p.locator("#misto-kyiv").isHidden(), "city Lviv shown");
  ok(await p.locator("#misto-lviv a[href='tel:+380676730603']").count() >= 1, "Lviv phone tel link");
  ok(await p.locator("[data-city-hint]").isHidden(), "hint hidden after a choice");
  await p.click("[data-city='dnipro']"); await p.waitForTimeout(300);
  ok(/Загальний номер мережі/.test(await p.locator("#misto-dnipro").innerText()), "Dnipro: school without own phone marked as network number");
  ok((await p.locator("#misto-dnipro .future-link, .future-link").first().evaluate(e => e.querySelectorAll(".visually-hidden").length)) === 0 && (await p.locator("#header .future-link").first().getAttribute("aria-label")) === null, "FutureLink note once");
  const fl = p.locator("#header .future-link").first(); await fl.hover(); await p.waitForTimeout(300);
  ok(await fl.getAttribute("aria-disabled") === "true" && (await fl.getAttribute("href")) === null, "FutureLink inactive");
  const hrefs = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map(a => a.getAttribute("href")));
  ok(!hrefs.some(h => /inventor\.com\.ua|inventorschool|^#$|^$/.test(h)), "no links to client site, no empty #");
  ok(!(await p.content()).match(/inventor\.com\.ua/), "no client domain in HTML");
  ok(!/Демо|демо|Тестовий/.test(await p.evaluate(() => document.body.innerText)), "no demo labels");
  ok(!/38660|32 школ/.test(await p.evaluate(() => document.body.innerText)), "no 38660 / 32 школи");
  await p.close();
  // mobile
  p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(url); await p.waitForTimeout(400);
  const cta = await p.locator(".hero__actions .btn").evaluateAll(els => els.map(e => e.getBoundingClientRect().bottom));
  ok(cta.every(y => y <= 844), "hero buttons above 844 on 390: " + cta.map(Math.round));
  ok(!(await p.locator("[data-mbar]").evaluate(e => e.classList.contains("is-shown"))), "bottom bar hidden on first screen");
  await p.evaluate(() => window.scrollTo(0, document.getElementById("kursy").offsetTop + 300)); await p.waitForTimeout(500);
  ok(await p.locator("[data-mbar]").evaluate(e => e.classList.contains("is-shown")), "bottom bar shown after hero");
  await p.evaluate(() => document.getElementById("zapys").scrollIntoView()); await p.waitForTimeout(500);
  ok(!(await p.locator("[data-mbar]").evaluate(e => e.classList.contains("is-shown"))), "bottom bar hidden over zapys");
  await p.click("[data-city='bucha']"); await p.waitForTimeout(300);
  ok(await p.locator("[data-mbar-phone]").getAttribute("href") === "tel:+380682323030", "bar phone follows city");
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.click(".menu__toggle"); await p.waitForTimeout(200);
  ok(await p.locator(".menu__panel a[href='#formaty']").isVisible(), "mobile menu opens");
  await p.click(".menu__panel a[href='#formaty']"); await p.waitForTimeout(800);
  ok(!(await p.locator("[data-menu]").evaluate(e => e.open)), "menu closes on anchor");
  for (const w of [320, 375, 768, 1024, 1440]) { await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(150); const sw = await p.evaluate(() => document.documentElement.scrollWidth); ok(sw <= w, `no horizontal scroll @${w} (${sw})`); }
  await p.close();
  // no JS
  const ctx = await b.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  p = await ctx.newPage(); await p.goto(url);
  ok(await p.locator("#grupa-1-6").isVisible() && await p.locator("#grupa-10-16").isVisible() && await p.locator("#misto-kharkiv").isVisible(), "no-JS: all course lists and cities visible");
  ok(await p.locator(".common a.btn[href='tel:+380444909080']").isVisible() && await p.locator(".common a[href='https://t.me/inventor_help_bot']").isVisible(), "no-JS: network call and Telegram buttons in zapys");
  await ctx.close();
  // reduced motion
  const rc = await b.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  p = await rc.newPage(); await p.goto(url); await p.waitForTimeout(50);
  const an = await p.evaluate(() => document.getAnimations().length);
  ok(an === 0, "reduced motion: no running animations (" + an + ")");
  await rc.close();
  await b.close();
})();
