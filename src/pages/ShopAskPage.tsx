import { FormEvent, useEffect, useState } from "react";
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Grid,
  GridItem,
  Heading,
  HStack,
  Input,
  LinkBox,
  LinkOverlay,
  Spinner,
  Tag,
  Text,
  Wrap,
  WrapItem,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../config";
import PieceImage from "../components/PieceImage";
import { getStyleProfile } from "../intelligence/memory";

type Product = {
  _id: string;
  title?: string;
  price?: number;
  images?: string[];
  slug?: string;
};

const HINTS = [
  "footwear for a shaadi",
  "fresh green lawn set for eid under 5000",
  "smart shoes for the office",
  "gift jewellery",
];

const ShopAskPage = () => {
  const [params, setParams] = useSearchParams();
  const initial = params.get("q") || "";
  const [query, setQuery] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [insight, setInsight] = useState("");
  const [parsed, setParsed] = useState<{ occasions?: string[]; colors?: string[]; max_price?: number | null }>({});
  const muted = useColorModeValue("gray.600", "gray.400");
  const cardBg = useColorModeValue("white", "gray.800");

  const run = async (q: string) => {
    const text = q.trim();
    if (!text) return;
    setLoading(true);
    setError(null);
    try {
      const profile = getStyleProfile();
      const { data } = await axios.post(`${API_BASE}/intelligence/smart-search`, {
        query: text,
        profile: profile || undefined,
      });
      setProducts(data.products || []);
      setInsight(data.insight || "");
      setParsed(data.parsed || {});
      setParams({ q: text });
    } catch {
      setError("Could not reach the style search.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initial) run(initial);
    // first load only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(query);
  };

  return (
    <Box px={{ base: 4, md: 8 }} py={8} maxW="1400px" mx="auto">
      <Heading size="lg" mb={2}>Ask the closet</Heading>
      <Text color={muted} mb={5}>
        Type a look in plain words. Search reads meaning, occasion, colour, and budget.
      </Text>
      <Box as="form" onSubmit={onSubmit} mb={4}>
        <HStack>
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. footwear for a shaadi"
            borderRadius="full"
            focusBorderColor="teal.400"
          />
          <Button type="submit" colorScheme="brand" isLoading={loading}>
            Search
          </Button>
        </HStack>
      </Box>
      <Wrap mb={6}>
        {HINTS.map((hint) => (
          <WrapItem key={hint}>
            <Tag
              as="button"
              borderRadius="full"
              colorScheme="brand"
              variant="subtle"
              onClick={() => {
                setQuery(hint);
                run(hint);
              }}
            >
              {hint}
            </Tag>
          </WrapItem>
        ))}
      </Wrap>
      {(parsed.occasions?.length || parsed.colors?.length || parsed.max_price) && (
        <Wrap mb={4}>
          {[...(parsed.occasions || []), ...(parsed.colors || []), parsed.max_price ? `under ${parsed.max_price}` : ""]
            .filter(Boolean)
            .map((chip) => (
              <WrapItem key={String(chip)}>
                <Tag borderRadius="full">{chip}</Tag>
              </WrapItem>
            ))}
        </Wrap>
      )}
      {insight && (
        <Text fontSize="sm" color={muted} mb={4}>
          {insight}
        </Text>
      )}
      {error && (
        <Alert status="warning" mb={4} borderRadius="md">
          <AlertIcon />
          {error}
        </Alert>
      )}
      {loading && (
        <HStack py={10} justify="center">
          <Spinner color="brand.500" />
        </HStack>
      )}
      {!loading && products.length > 0 && (
        <Grid templateColumns="repeat(auto-fill, minmax(220px, 1fr))" gap={5}>
          {products.map((product) => (
            <LinkBox
              key={product._id}
              as={GridItem}
              borderWidth="1px"
              borderRadius="xl"
              overflow="hidden"
              bg={cardBg}
              _hover={{ shadow: "lg", borderColor: "teal.400" }}
            >
              <PieceImage src={product.images?.[0]} alt={product.title || "Piece"} title={product.title} h="220px" objectFit="cover" />
              <Box p={4}>
                <LinkOverlay as={RouterLink} to={`/products/${product.slug || product._id}`} fontWeight="semibold">
                  {product.title}
                </LinkOverlay>
                {product.price != null && <Text fontSize="sm" mt={1}>Rs. {product.price}</Text>}
              </Box>
            </LinkBox>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default ShopAskPage;
