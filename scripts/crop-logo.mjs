// Вирізає логотип INVENTOR зі скриншота поточного сайту (audit/screens/home-mobile-fold.png, область 40,120–740,248).
import sharp from "sharp";
const src = new URL("./source/home-mobile-fold.png", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
const out = new URL("../public/img/", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
const region = { left: 40, top: 120, width: 700, height: 128 };
const base = sharp(src).extract(region);
await base.clone().png({ compressionLevel: 9 }).toFile(out + "inventor-logo.png");
await base.clone().webp({ quality: 92 }).toFile(out + "inventor-logo.webp");
console.log("logo ok");
// Фавікон — жовтий модуль логотипа з фігуркою (перші 128 × 128 px кропу).
await sharp(src).extract({ left: 40, top: 120, width: 128, height: 128 }).resize(64, 64).png().toFile(out + "favicon.png");
console.log("favicon ok");
