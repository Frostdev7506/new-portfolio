import assert from "node:assert/strict";
import { test } from "node:test";
import { socialLinks } from "../data/socials.ts";
import { siteConfig } from "../data/site.ts";
import { qrSvg, toAbsoluteUrl } from "./qr.ts";

test("social links are unique, valid and cover the site profile", () => {
  const ids = new Set();
  for (const link of socialLinks) {
    assert.ok(link.label && link.handle, `${link.id}: missing label or handle`);
    assert.ok(!ids.has(link.id), `duplicate social id: ${link.id}`);
    ids.add(link.id);
    assert.match(link.href, /^(https:\/\/|\/|mailto:)/, `${link.id}: unsupported href`);
  }
  const hrefs = socialLinks.map((link) => link.href);
  for (const link of socialLinks) {
    assert.ok(link.href.length > 0, `${link.id}: empty href`);
  }
  for (const url of Object.values(siteConfig.social)) {
    assert.ok(hrefs.includes(url), `missing profile link: ${url}`);
  }
});

test("QR payloads use absolute URLs", () => {
  assert.equal(toAbsoluteUrl("/blog"), `${siteConfig.url}/blog`);
  assert.equal(toAbsoluteUrl("mailto:a@b.co"), "mailto:a@b.co");
  const svg = qrSvg(toAbsoluteUrl("/blog"));
  assert.match(svg, /^<svg[^>]+viewBox=/);
});
