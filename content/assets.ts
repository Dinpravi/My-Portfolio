/** Image assets. Replace a file under /public to update it. */
export interface Asset {
  src: string;
  alt: string;
}

export const assets = {
  hero: {
    src: "/images/hero-developer.png",
    alt: "Dinesh Ramesh at a desk with a laptop and a monitor showing the Agentic Software Factory",
  },
} satisfies Record<string, Asset>;
