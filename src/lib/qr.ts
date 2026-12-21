import qrcode from "qrcode-generator";
import { fullUrl } from "./seo.ts";

export function toAbsoluteUrl(href: string) {
  return href.startsWith("/") ? fullUrl(href) : href;
}

export function qrSvg(value: string) {
  const qr = qrcode(0, "M");
  qr.addData(value);
  qr.make();
  return qr.createSvgTag({ cellSize: 8, margin: 32, scalable: true });
}
