import { absolute } from "@/lib/content";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absolute("/sitemap.xml"),
  };
}
