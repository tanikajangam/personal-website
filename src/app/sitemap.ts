import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://tanikajangam.com/" }, { url: "https://tanikajangam.com/portfolio" }];
}
