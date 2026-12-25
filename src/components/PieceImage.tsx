import { useEffect, useState } from "react";
import { Box, Image } from "@chakra-ui/react";
import { mediaUrl } from "../config";

const COLOR_HEX: Record<string, string> = {
  green: "#7aa88a",
  sage: "#7aa88a",
  white: "#f4f1ea",
  ivory: "#efe8d8",
  maroon: "#7a2430",
  gold: "#c4a15a",
  navy: "#243656",
  beige: "#d8c7a4",
  teal: "#0d9488",
  black: "#222222",
  pink: "#e2b7b0",
  blush: "#e2b7b0",
  charcoal: "#3a3d44",
  mustard: "#c4922a",
  olive: "#5c6840",
  red: "#8b1e2d",
  blue: "#7eafd4",
  brown: "#5a3a28",
  mint: "#9dcec0",
  tan: "#8a5a32",
  emerald: "#0f6b4c",
};

function hueFromColors(colors?: string[]) {
  const key = String(colors?.[0] || "").toLowerCase();
  return COLOR_HEX[key] || "#8a8f98";
}

function kindFrom(title?: string, category?: string) {
  const hay = `${title || ""} ${category || ""}`.toLowerCase();
  if (/khussa|loafer|shoe|footwear/.test(hay)) return "shoe";
  if (/earring|jewel/.test(hay)) return "jewel";
  if (/tote|bag/.test(hay)) return "bag";
  if (/shawl/.test(hay)) return "shawl";
  if (/pant|trouser|cargo/.test(hay)) return "pants";
  if (/waistcoat|vest/.test(hay)) return "vest";
  if (/jacket/.test(hay)) return "jacket";
  if (/tee|shirt/.test(hay)) return "shirt";
  return "kurta";
}

function FallbackArt({ title, category, colors }: { title?: string; category?: string; colors?: string[] }) {
  const fill = hueFromColors(colors);
  const kind = kindFrom(title, category);
  return (
    <Box as="svg" viewBox="0 0 640 800" w="100%" h="100%" display="block" aria-hidden>
      <rect width="640" height="800" fill="#f4f0ea" />
      <ellipse cx="320" cy="690" rx="170" ry="22" fill="#000" opacity="0.08" />
      {kind === "shoe" ? (
        <>
          <ellipse cx="250" cy="470" rx="118" ry="42" fill={fill} />
          <ellipse cx="400" cy="500" rx="118" ry="42" fill={fill} />
        </>
      ) : kind === "bag" ? (
        <rect x="190" y="300" width="260" height="250" rx="28" fill={fill} />
      ) : kind === "pants" ? (
        <>
          <rect x="214" y="250" width="104" height="390" fill={fill} />
          <rect x="322" y="250" width="104" height="390" fill={fill} />
        </>
      ) : (
        <path
          d="M215 215 L255 180 H385 L425 215 L500 275 L455 315 L430 285 L445 640 H195 L210 285 L185 315 L140 275 Z"
          fill={fill}
        />
      )}
    </Box>
  );
}

type Props = {
  src?: string | null;
  alt: string;
  title?: string;
  category?: string;
  colors?: string[];
  h?: string | number;
  w?: string | number;
  objectFit?: "cover" | "contain";
  borderRadius?: string;
};

const PieceImage = ({
  src,
  alt,
  title,
  category,
  colors,
  h = "100%",
  w = "100%",
  objectFit = "cover",
  borderRadius,
}: Props) => {
  const url = mediaUrl(src);
  const [failed, setFailed] = useState(!url);

  useEffect(() => {
    setFailed(!url);
  }, [url]);

  if (failed) {
    return (
      <Box h={h} w={w} overflow="hidden" borderRadius={borderRadius} bg="#f4f0ea">
        <FallbackArt title={title || alt} category={category} colors={colors} />
      </Box>
    );
  }

  return (
    <Image
      src={url}
      alt={alt}
      h={h}
      w={w}
      objectFit={objectFit}
      borderRadius={borderRadius}
      bg="#f4f0ea"
      onError={() => setFailed(true)}
    />
  );
};

export default PieceImage;
