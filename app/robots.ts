import type { MetadataRoute } from "next";
import { isComingSoonEnabled } from "@/lib/preview-auth";

export default function robots(): MetadataRoute.Robots {
  return isComingSoonEnabled()
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/" } };
}
