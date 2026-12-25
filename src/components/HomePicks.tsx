import { Box, Heading, HStack, LinkBox, LinkOverlay, Text, useColorModeValue } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE } from "../config";
import PieceImage from "./PieceImage";
import { getRecentViews, getStyleProfile, styleQueryFromProfile } from "../intelligence/memory";
import useUserStore from "../userStore";

const Rail = ({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: any[];
}) => {
  const cardBg = useColorModeValue("white", "gray.800");
  if (!items?.length) return null;

  return (
    <Box mb={8}>
      <Heading size="md" mb={1}>
        {title}
      </Heading>
      <Text fontSize="sm" color="gray.500" mb={4}>
        {subtitle}
      </Text>
      <HStack
        overflowX="auto"
        spacing={4}
        pb={2}
        align="stretch"
        sx={{
          scrollSnapType: "x mandatory",
          "&::-webkit-scrollbar": { height: "8px" },
        }}
      >
        {items.slice(0, 8).map((p) => {
          const id = p.id || p._id;
          const img = p.image || p.images?.[0] || "";
          return (
            <LinkBox
              key={id}
              minW={{ base: "168px", md: "210px" }}
              maxW={{ base: "168px", md: "210px" }}
              bg={cardBg}
              borderRadius="2xl"
              overflow="hidden"
              borderWidth="1px"
              scrollSnapAlign="start"
              _hover={{ shadow: "md" }}
            >
              <Box h="240px" bg="#f4f0ea" overflow="hidden">
                <PieceImage
                  src={img}
                  alt={p.title}
                  title={p.title}
                  category={p.category}
                  colors={p.colors}
                  h="240px"
                  objectFit="contain"
                />
              </Box>
              <Box p={3}>
                <LinkOverlay as={RouterLink} to={`/products/${p.slug || id}`} fontSize="sm" fontWeight="600" noOfLines={2}>
                  {p.title}
                </LinkOverlay>
                {p.price != null && (
                  <Text fontSize="sm" mt={1}>
                    Rs. {Math.floor(p.price)}
                  </Text>
                )}
              </Box>
            </LinkBox>
          );
        })}
      </HStack>
    </Box>
  );
};

const HomePicks = () => {
  const recent = getRecentViews();
  const { user, isLoggedIn } = useUserStore();
  const uid = user.id || user._id;
  const [picks, setPicks] = useState<any[]>([]);
  const [profileTick, setProfileTick] = useState(0);
  const profile = getStyleProfile();

  useEffect(() => {
    const onSave = () => setProfileTick((n) => n + 1);
    window.addEventListener("mc-style-profile", onSave);
    return () => window.removeEventListener("mc-style-profile", onSave);
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        if (isLoggedIn && uid) {
          const params = profile
            ? {
                occasions: (profile.occasions || []).join(","),
                vibes: (profile.vibes || []).join(","),
                colors: (profile.colors || []).join(","),
                budget: profile.budget,
              }
            : undefined;
          const { data } = await axios.get(`${API_BASE}/intelligence/for-you/${uid}`, { params });
          setPicks(data.products || []);
          return;
        }
        if (profile) {
          const { data } = await axios.post(`${API_BASE}/intelligence/smart-search`, {
            query: styleQueryFromProfile(profile),
            profile,
          });
          setPicks(data.products || []);
        } else {
          const { data } = await axios.get(`${API_BASE}/intelligence/trending`);
          setPicks(data.products || []);
        }
      } catch {
        /* offline / empty catalog */
      }
    };
    load();
  }, [isLoggedIn, uid, profile?.updatedAt, profileTick]);

  return (
    <Box>
      <Rail
        title="For you"
        subtitle={isLoggedIn ? "Learned from what you browse" : "From your style quiz / trending"}
        items={picks}
      />
      <Rail title="Recently viewed" subtitle="Pick up where you left off" items={recent} />
    </Box>
  );
};

export default HomePicks;
