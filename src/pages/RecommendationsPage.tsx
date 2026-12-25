import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  GridItem,
  Text,
  Flex,
  Spinner,
  Alert,
  AlertIcon,
  Heading,
  LinkBox,
  LinkOverlay,
  Tag,
  Wrap,
  WrapItem,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { API_BASE } from "../config";
import PieceImage from "../components/PieceImage";
import useUserStore from "../userStore";
import { getStyleProfile } from "../intelligence/memory";

interface Product {
  _id: string;
  title?: string;
  name?: string;
  description?: string;
  images?: string[];
  imageUrl?: string;
  slug?: string;
  price?: number;
}

interface ScoreRow {
  id: string;
  score: number;
  reasons?: string[];
}

const SOURCE_COPY: Record<string, string> = {
  "hybrid-rrf": "Ranked from similar shoppers, pieces you viewed, and a diversity pass.",
  "trained-ranker": "Ranked by the trained style model from pieces you viewed and similar shoppers.",
  "cold-start-profile": "No history yet — ranked from your style quiz and popular pieces.",
  trending: "Popular pieces while we learn your taste.",
};

const RecommendationsPage: React.FC = () => {
  const { userId: paramUserId } = useParams();
  const storeUser = useUserStore((s) => s.user);
  const userId = paramUserId || storeUser.id || storeUser._id;
  const muted = useColorModeValue("gray.600", "gray.400");
  const cardBg = useColorModeValue("white", "gray.800");

  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [scores, setScores] = useState<Record<string, ScoreRow>>({});
  const [source, setSource] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!userId) {
        setError("Sign in to see your AI picks.");
        return;
      }
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("token");
      const profile = getStyleProfile();
      try {
        const params = new URLSearchParams();
        if (profile?.occasions?.length) params.set("occasions", profile.occasions.join(","));
        if (profile?.vibes?.length) params.set("vibes", profile.vibes.join(","));
        if (profile?.colors?.length) params.set("colors", profile.colors.join(","));
        if (profile?.budget) params.set("budget", profile.budget);
        const qs = params.toString();
        const response = await fetch(
          `${API_BASE}/intelligence/for-you/${userId}${qs ? `?${qs}` : ""}`,
          { headers: token ? { Authorization: `Bearer ${token}` } : {} },
        );
        const data = await response.json();
        if (response.ok && Array.isArray(data.products)) {
          setRecommendedProducts(data.products);
          setSource(data.source || "");
          const map: Record<string, ScoreRow> = {};
          for (const row of data.scores || []) map[String(row.id)] = row;
          setScores(map);
          return;
        }
        setError(data.message || "Failed to load recommendations.");
      } catch {
        setError("Could not reach the recommendation service.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, [userId]);

  const label = (p: Product) => p.title || p.name || "Product";
  const img = (p: Product) => p.imageUrl || p.images?.[0] || "";

  return (
    <Box px={{ base: 4, md: 8 }} py={8} maxW="1400px" mx="auto">
      <Heading size="lg" mb={2}>For you</Heading>
      <Text color={muted} mb={6}>
        {SOURCE_COPY[source] || "AI picks based on your taste and activity."}
      </Text>

      {loading && (
        <Flex justify="center" align="center" height="40vh">
          <Spinner size="xl" color="teal.400" />
        </Flex>
      )}

      {error && (
        <Alert status="warning" mb={4} borderRadius="md">
          <AlertIcon />
          {error}
        </Alert>
      )}

      {!loading && recommendedProducts.length > 0 && (
        <Grid templateColumns="repeat(auto-fill, minmax(220px, 1fr))" gap={5}>
          {recommendedProducts.map((product) => (
            <LinkBox
              key={product._id}
              as={GridItem}
              borderWidth="1px"
              borderRadius="xl"
              overflow="hidden"
              bg={cardBg}
              _hover={{ shadow: "lg", borderColor: "teal.400" }}
              transition="all .2s"
            >
              <PieceImage
                src={img(product)}
                alt={label(product)}
                title={label(product)}
                h="220px"
                objectFit="cover"
              />
              <Box p={4}>
                <LinkOverlay
                  as={RouterLink}
                  to={product.slug ? `/products/${product.slug}` : `/products/${product._id}`}
                  fontWeight="semibold"
                  fontSize="md"
                >
                  {label(product)}
                </LinkOverlay>
                {product.price != null && (
                  <Text fontSize="sm" mt={1}>Rs. {product.price}</Text>
                )}
                {scores[product._id]?.reasons?.length ? (
                  <Wrap mt={2} spacing={1}>
                    {scores[product._id].reasons!.slice(0, 2).map((reason) => (
                      <WrapItem key={reason}>
                        <Tag size="sm" colorScheme="brand" borderRadius="full">{reason}</Tag>
                      </WrapItem>
                    ))}
                  </Wrap>
                ) : null}
              </Box>
            </LinkBox>
          ))}
        </Grid>
      )}

      {!loading && !error && recommendedProducts.length === 0 && (
        <Text>No recommendations yet. Browse a few products and the ranker will learn your style.</Text>
      )}
    </Box>
  );
};

export default RecommendationsPage;
