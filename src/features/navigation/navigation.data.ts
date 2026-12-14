import perfectPhone from "@/assets/devices/compre.webp";
import motoboy from "@/assets/devices/troca.webp";
import brokenPhone from "@/assets/devices/reparo.webp";
import { SHOPEE_STORE_URL } from "@/constants/links";

export const landingPages = [
  {
    label: "Compre",
    path: SHOPEE_STORE_URL,
    external: true,
    description: "Celulares revisados na loja Shopee",
    image: perfectPhone,
  },
  {
    label: "Troque",
    path: "/troque",
    external: false,
    description: "Use seu celular usado como entrada",
    image: motoboy,
  },
  {
    label: "Repare",
    path: "/repare",
    external: false,
    description: "Conserto rapido com garantia",
    image: brokenPhone,
  },
] as const;

export const navPages = [
  { label: "Garantia", path: "/garantia" },
  { label: "FAQ", path: "/faq" },
  { label: "Contato", path: "/contato" },
] as const;
