/**
 * Partner Logo Paths
 * All partner logos are stored in the public/partners directory
 */

export const partnerLogos = {
  brigade: {
    png: "/partners/brigade png.png",
    jpg: "/partners/brigade jpeg.jpg",
  },
  embassy: {
    png: "/partners/embassy png.png",
    jpg: "/partners/embassy jpeg.jpg",
  },
  godrej: {
    png: "/partners/godreg png.png",
    jpg: "/partners/godrej  jpeg.jpg",
  },
  lodha: {
    png: "/partners/lodha png.png",
    jpg: "/partners/lodha jpeg.jpg",
  },
  nambiar: {
    png: "/partners/nambiar png.png",
    jpg: "/partners/nambiar jpeg.jpg",
  },
  prestige: {
    png: "/partners/prestige  png.png",
    jpg: "/partners/prestige  jpeg.jpg",
  },
} as const;

// Direct paths for easy use
export const PARTNER_LOGO_PATHS = {
  BRIGADE: "/partners/brigade png.png",
  EMBASSY: "/partners/embassy png.png",
  GODREJ: "/partners/godreg png.png",
  LODHA: "/partners/lodha png.png",
  NAMBIAR: "/partners/nambiar png.png",
  PRESTIGE: "/partners/prestige  png.png",
} as const;

/**
 * Helper function to get partner logo path
 * Defaults to PNG if available, falls back to JPG
 */
export const getPartnerLogo = (
  partner: keyof typeof partnerLogos,
  format: "png" | "jpg" = "png"
): string => {
  return partnerLogos[partner]?.[format] || "";
};
