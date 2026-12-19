import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins once, here. Import gsap from this file everywhere else.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
