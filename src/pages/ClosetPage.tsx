import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  AlertIcon,
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  SimpleGrid,
  Skeleton,
  Text,
  Wrap,
  WrapItem,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import axios from "axios";
import { API_BASE, mediaUrl } from "../config";
import useUserStore from "../userStore";
import useComparisonStore from "../comparisonStore";
import { brandStoreLabel, brandStoreUrl } from "../lib/brandStores";

type ClosetProduct = {
  _id: string;
  title?: string;
  brand?: string;
  price?: number;
  images?: string[];
  occasion?: string;
  colors?: string[];
  sizes?: string[];
};

type ClosetItem = {
  _id: string;
  customNotes?: string;
  product?: ClosetProduct;
};

const ClosetPage = () => {
  const { user, isLoggedIn } = useUserStore();
  const uid = user.id || user._id;
  const toast = useToast();
  const navigate = useNavigate();
  const { addToComparison, isInComparison, clearComparison } = useComparisonStore();
  const [loading, setLoading] = useState(true);
  const [closetId, setClosetId] = useState<string | null>(null);
  const [items, setItems] = useState<ClosetItem[]>([]);
  const [brandFilter, setBrandFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const cardBg = useColorModeValue("white", "gray.800");
  const muted = useColorModeValue("gray.600", "gray.400");
  const chipBg = useColorModeValue("brand.50", "whiteAlpha.100");
  const borderColor = useColorModeValue("blackAlpha.100", "whiteAlpha.200");

  const auth = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const load = async () => {
    if (!uid) return;
    setLoading(true);
    try {
      const { data } = await axios.get(`${API_BASE}/closets/${uid}`, { headers: auth() });
      const closets = Array.isArray(data) ? data : [];
      if (!closets.length) {
        const created = await axios.post(
          `${API_BASE}/closets`,
          { userId: uid, name: "My closet" },
          { headers: auth() },
        );
        setClosetId(created.data._id || created.data.id);
        setItems([]);
      } else {
        const nextItems: ClosetItem[] = closets[0].items || [];
        setClosetId(closets[0]._id || closets[0].id);
        setItems(nextItems);
        const drafts: Record<string, string> = {};
        nextItems.forEach((item) => {
          drafts[item._id] = item.customNotes || "";
        });
        setNoteDrafts(drafts);
      }
    } catch {
      toast({ title: "Could not load your closet.", status: "error", duration: 2500, isClosable: true });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn && uid) load();
    else setLoading(false);
  }, [isLoggedIn, uid]);

  const brands = useMemo(() => {
    const names = items
      .map((item) => item.product?.brand)
      .filter((name): name is string => Boolean(name));
    return ["All", ...Array.from(new Set(names))];
  }, [items]);

  const visible = items.filter((item) => {
    const brandOk = brandFilter === "All" || item.product?.brand === brandFilter;
    const q = query.trim().toLowerCase();
    if (!q) return brandOk;
    const hay = [
      item.product?.title,
      item.product?.brand,
      item.product?.occasion,
      item.customNotes,
      noteDrafts[item._id],
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return brandOk && hay.includes(q);
  });

  const removeItem = async (itemId: string) => {
    if (!closetId) return;
    try {
      await axios.delete(`${API_BASE}/closet-items/${closetId}/items/${itemId}`, { headers: auth() });
      setItems((prev) => prev.filter((item) => item._id !== itemId));
      toast({ title: "Removed from closet", status: "info", duration: 1500, isClosable: true });
    } catch {
      toast({ title: "Could not remove that piece.", status: "error", duration: 2500, isClosable: true });
    }
  };

  const saveNote = async (itemId: string) => {
    if (!closetId) return;
    setSavingId(itemId);
    try {
      const customNotes = (noteDrafts[itemId] || "").trim();
      await axios.patch(
        `${API_BASE}/closet-items/${closetId}/items/${itemId}`,
        { customNotes },
        { headers: auth() },
      );
      setItems((prev) => prev.map((item) => (item._id === itemId ? { ...item, customNotes } : item)));
      toast({ title: "Note saved", status: "success", duration: 1500, isClosable: true });
    } catch {
      toast({ title: "Could not save that note.", status: "error", duration: 2500, isClosable: true });
    } finally {
      setSavingId(null);
    }
  };

  const compareItem = (productId?: string) => {
    if (!productId) return;
    addToComparison(productId);
    toast({ title: "Added to compare", status: "success", duration: 1500, isClosable: true });
  };

  const compareVisible = () => {
    const ids = visible.map((item) => item.product?._id).filter((id): id is string => Boolean(id)).slice(0, 3);
    if (ids.length < 2) {
      toast({ title: "Save at least 2 pieces to compare.", status: "warning", duration: 2000, isClosable: true });
      return;
    }
    clearComparison();
    ids.forEach((id) => addToComparison(id));
    navigate(`/compare?ids=${ids.join(",")}`);
  };

  if (!isLoggedIn) {
    return (
      <Box px={{ base: 4, md: 8 }} py={12} maxW="720px" mx="auto">
        <Heading size="lg" mb={3}>My closet</Heading>
        <Text color={muted} mb={5}>
          Sign in to keep pieces from different brands in one place, then compare them before you visit a store.
        </Text>
        <Button as={RouterLink} to="/login" colorScheme="brand">Sign in</Button>
      </Box>
    );
  }

  return (
    <Box px={{ base: 4, md: 8 }} py={8} maxW="1200px" mx="auto">
      <Flex justify="space-between" align={{ base: "start", md: "end" }} gap={4} wrap="wrap" mb={6}>
        <Box>
          <Heading size="lg" mb={2}>My closet</Heading>
          <Text color={muted} maxW="52ch">
            Pieces you saved from many brands. Add a note, compare them here, then open the brand store when you are ready to buy.
          </Text>
        </Box>
        <HStack>
          <Badge colorScheme="brand" borderRadius="full" px={3} py={1}>
            {items.length} {items.length === 1 ? "piece" : "pieces"}
          </Badge>
          <Button size="sm" variant="outline" onClick={compareVisible}>
            Compare these
          </Button>
        </HStack>
      </Flex>

      <Flex gap={3} wrap="wrap" mb={5} align="center">
        <InputGroup maxW="320px">
          <InputLeftElement pointerEvents="none">
            <FaSearch color="gray" />
          </InputLeftElement>
          <Input
            placeholder="Search title, brand, or note"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            bg={cardBg}
          />
        </InputGroup>
      </Flex>

      {brands.length > 1 && (
        <Wrap mb={6} spacing={2}>
          {brands.map((brand) => (
            <WrapItem key={brand}>
              <Button
                size="sm"
                borderRadius="full"
                variant={brandFilter === brand ? "solid" : "outline"}
                colorScheme="brand"
                bg={brandFilter === brand ? undefined : chipBg}
                onClick={() => setBrandFilter(brand)}
              >
                {brand}
              </Button>
            </WrapItem>
          ))}
        </Wrap>
      )}

      {loading && (
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
          {[1, 2, 3].map((n) => (
            <Skeleton key={n} height="360px" borderRadius="xl" />
          ))}
        </SimpleGrid>
      )}

      {!loading && items.length === 0 && (
        <Alert status="info" borderRadius="xl" alignItems="start">
          <AlertIcon />
          <Box>
            <Text fontWeight="600">Your closet is empty.</Text>
            <Text fontSize="sm" mt={1}>Browse the catalog, open a piece, and tap Add to closet.</Text>
            <Button as={RouterLink} to="/" size="sm" mt={3} colorScheme="brand">Browse pieces</Button>
          </Box>
        </Alert>
      )}

      {!loading && items.length > 0 && visible.length === 0 && (
        <Alert status="info" borderRadius="xl">
          <AlertIcon />
          No pieces match this brand or search.
        </Alert>
      )}

      {!loading && visible.length > 0 && (
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={5}>
          {visible.map((item) => {
            const product = item.product;
            const id = product?._id;
            const store = brandStoreUrl(product?.brand);
            const sizes = (product?.sizes || []).slice(0, 4).join(" · ");
            const colors = (product?.colors || []).slice(0, 3).join(" · ");
            return (
              <Box
                key={item._id}
                bg={cardBg}
                borderWidth="1px"
                borderColor={borderColor}
                borderRadius="xl"
                overflow="hidden"
                transition="transform .2s, box-shadow .2s"
                _hover={{ transform: "translateY(-3px)", boxShadow: "md" }}
              >
                <Image
                  src={mediaUrl(product?.images?.[0])}
                  alt={product?.title || "Closet item"}
                  h="180px"
                  w="100%"
                  objectFit="cover"
                />
                <Box p={4}>
                  <HStack justify="space-between" mb={2}>
                    <Badge colorScheme="brand" borderRadius="full">{product?.brand || "Brand"}</Badge>
                    {product?.occasion && <Text fontSize="xs" color={muted}>{product.occasion}</Text>}
                  </HStack>
                  <Text fontWeight="600" noOfLines={2}>{product?.title || "Saved piece"}</Text>
                  {product?.price != null && <Text fontSize="sm" mt={1}>Rs. {product.price}</Text>}
                  {(sizes || colors) && (
                    <Text fontSize="xs" color={muted} mt={1} noOfLines={1}>
                      {[colors, sizes].filter(Boolean).join("  ·  ")}
                    </Text>
                  )}
                  <Input
                    mt={3}
                    size="sm"
                    placeholder="Note, e.g. need 5 for Eid"
                    value={noteDrafts[item._id] ?? ""}
                    onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [item._id]: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveNote(item._id);
                    }}
                  />
                  <HStack mt={3} wrap="wrap">
                    <Button size="sm" colorScheme="brand" onClick={() => saveNote(item._id)} isLoading={savingId === item._id}>
                      Save note
                    </Button>
                    <Button as={RouterLink} to={id ? `/products/${id}` : "/"} size="sm" variant="outline">
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => compareItem(id)} isDisabled={!id || isInComparison(id || "")}>
                      {id && isInComparison(id) ? "In compare" : "Compare"}
                    </Button>
                  </HStack>
                  <HStack mt={2} wrap="wrap">
                    {store ? (
                      <Button as="a" href={store} target="_blank" rel="noreferrer" size="sm" variant="ghost">
                        {brandStoreLabel(product?.brand)}
                      </Button>
                    ) : (
                      <Text fontSize="xs" color={muted}>Brand store link not ready</Text>
                    )}
                    <Button size="sm" variant="ghost" onClick={() => removeItem(item._id)}>Remove</Button>
                  </HStack>
                </Box>
              </Box>
            );
          })}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default ClosetPage;
