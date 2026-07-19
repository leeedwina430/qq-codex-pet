import { fileURLToPath } from "node:url";

export const QQ_SPRITESHEET_SHA256 =
  "df9061fe2c74c0db07cb8a528b3a8bce27d3fcab0e04cb15e25bbb35b9f305a2";

const qq = Object.freeze({
  slug: "qq",
  id: "qq",
  displayName: "QQ",
  version: "1.0.0",
  manifestPath: fileURLToPath(new URL("../qq/pet.json", import.meta.url)),
  spritesheetPath: fileURLToPath(
    new URL("../qq/spritesheet.webp", import.meta.url),
  ),
  spritesheetSha256: QQ_SPRITESHEET_SHA256,
});

const catalog = new Map([[qq.slug, qq]]);

export function getPet(slug) {
  return catalog.get(slug);
}

export function listPets() {
  return [...catalog.values()];
}
