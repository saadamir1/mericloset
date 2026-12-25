import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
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
import { FaBalanceScale, FaExternalLinkAlt, FaSearch, FaTrash } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import axios from "axios";
import { API_BASE } from "../config";
import useUserStore from "../userStore";
import useComparisonStore from "../comparisonStore";
import { brandStoreLabel, brandStoreUrl } from "../lib/brandStores";
import SavedLookCard, { LookAction } from "../components/SavedLookCard";

type ClosetProduct = {
  _id: string;
  title?: string;
  brand?: string;
  price?: number;
  images?: string[];
  occasion?: string;
  colors?: string[];
  sizes?: string[];
  category?: string;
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
  const [occasionFilter, setOccasionFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const cardBg = useColorModeValue("white", "gray.800");
  const muted = useColorModeValue("gray.600", "gray.400");
  const chipBg = useColorModeValue("white", "whiteAlpha.100");
  const pageBg = useColorModeValue("transparent", "transparent");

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

  const occasions = useMemo(() => {
    const names = items
      .map((item) => item.product?.occasion)
      .filter((name): name is string => Boolean(name));
    return ["All", ...Array.from(new Set(names))];
  }, [items]);

  const visible = items.filter((item) => {
    const brandOk = brandFilter === "All" || item.product?.brand === brandFilter;
    const occasionOk = occasionFilter === "All" || item.product?.occasion === occasionFilter;
    const q = query.trim().toLowerCase();
    if (!q) return brandOk && occasionOk;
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
    return brandOk && occasionOk && hay.includes(q);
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
    const customNotes = (noteDrafts[itemId] || "").trim();
    const current = items.find((item) => item._id === itemId)?.customNotes || "";
    if (customNotes === current) return;
    setSavingId(itemId);
    try {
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
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 8 }} maxW="1280px" mx="auto" bg={pageBg} overflowX="hidden">
      <Flex justify="space-between" align={{ base: "start", md: "end" }} gap={4} wrap="wrap" mb={6}>
        <Box>
          <Text fontSize="xs" letterSpacing="0.16em" textTransform="uppercase" color="brand.600" mb={1}>
            Wardrobe
          </Text>
          <Heading size="lg" mb={2}>My closet</Heading>
          <Text color={muted} maxW="52ch">
            Pieces you saved from many brands. Compare them here, then open the brand store when you are ready to buy.
          </Text>
        </Box>
        <HStack>
          <Text fontSize="sm" color={muted}>
            {items.length} {items.length === 1 ? "piece" : "pieces"}
          </Text>
          <Button size="sm" variant="outline" onClick={compareVisible}>
            Compare these
          </Button>
        </HStack>
      </Flex>

      <Flex
        gap={3}
        wrap="wrap"
        mb={4}
        align="center"
        bg={cardBg}
        borderWidth="1px"
        borderColor="blackAlpha.100"
        borderRadius="xl"
        px={3}
        py={2}
      >
        <InputGroup maxW={{ base: "100%", md: "280px" }}>
          <InputLeftElement pointerEvents="none">
            <FaSearch color="gray" />
          </InputLeftElement>
          <Input
            placeholder="Search title, brand, or note"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            variant="unstyled"
            pl={8}
          />
        </InputGroup>
        {occasions.length > 1 && (
          <Wrap spacing={2}>
            {occasions.map((occasion) => (
              <WrapItem key={occasion}>
                <Button
                  size="xs"
                  borderRadius="full"
                  variant={occasionFilter === occasion ? "solid" : "ghost"}
                  colorScheme="brand"
                  onClick={() => setOccasionFilter(occasion)}
                >
                  {occasion}
                </Button>
              </WrapItem>
            ))}
          </Wrap>
        )}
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
        <SimpleGrid columns={{ base: 2, md: 3, xl: 4 }} spacing={4}>
          {[1, 2, 3, 4].map((n) => (
            <Skeleton key={n} height="340px" borderRadius="2xl" />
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
          No pieces match this brand, occasion, or search.
        </Alert>
      )}

      {!loading && visible.length > 0 && (
        <SimpleGrid columns={{ base: 2, md: 3, xl: 4 }} spacing={4}>
          {visible.map((item) => {
            const product = item.product;
            const id = product?._id;
            const store = brandStoreUrl(product?.brand);
            return (
              <SavedLookCard
                key={item._id}
                to={id ? `/products/${id}` : undefined}
                image={product?.images?.[0]}
                title={product?.title || "Saved piece"}
                brand={product?.brand}
                price={product?.price}
                occasion={product?.occasion}
                colors={product?.colors}
                note={item.customNotes}
                noteValue={noteDrafts[item._id] ?? ""}
                onNoteChange={(value) => setNoteDrafts((prev) => ({ ...prev, [item._id]: value }))}
                onNoteSave={() => saveNote(item._id)}
                noteSaving={savingId === item._id}
                actions={
                  <>
                    <LookAction label="View" icon={<FiEye />} to={id ? `/products/${id}` : "/"} />
                    <LookAction
                      label={id && isInComparison(id) ? "In compare" : "Compare"}
                      icon={<FaBalanceScale />}
                      onClick={() => compareItem(id)}
                      isDisabled={!id || isInComparison(id || "")}
                    />
                    {store && (
                      <LookAction
                        label={brandStoreLabel(product?.brand)}
                        icon={<FaExternalLinkAlt />}
                        href={store}
                      />
                    )}
                    <LookAction label="Remove" icon={<FaTrash />} onClick={() => removeItem(item._id)} />
                  </>
                }
              />
            );
          })}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default ClosetPage;
