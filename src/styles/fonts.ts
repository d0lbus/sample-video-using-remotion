import {loadFont} from "@remotion/google-fonts/Lexend";

const lexend = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const fontFamily = lexend.fontFamily;