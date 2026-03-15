import { goalixBrand } from "@/lib/config/brand";

export const siteConfig = {
  name: goalixBrand.name,
  slogan: goalixBrand.slogan,
  description:
    "Goalix is a premium football web app for live scores, fixtures, results, standings and match detail pages.",
  navigation: [
    { label: "Início", href: "/" },
    { label: "Ao vivo", href: "/?view=live" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Pesquisa", href: "/search" },
    { label: "Competições", href: "/search?q=liga" },
  ],
};
