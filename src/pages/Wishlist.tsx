import { useEffect, useState } from "react";
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Skeleton,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { FaArchive, FaBalanceScale, FaExternalLinkAlt, FaTrash } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import axios from "axios";
import useComparisonStore from "../comparisonStore";
import { brandStoreLabel, brandStoreUrl } from "../lib/brandStores";
import { API_BASE } from "../config";
import userStore from "../userStore";
import SavedLookCard, { LookAction } from "../components/SavedLookCard";

interface Product {
  _id: string;
  title: string;
  brand: string;
  price: number;
  description?: string;
  images: string[];
  category?: string;
  occasion?: string;
  colors?: string[];
}

interface WishlistItem {
  _id: string;
  product: Product;
}

const WishlistPage = () => {
  const muted = useColorModeValue("gray.600", "gray.400");
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = userStore();
  const toast = useToast();
  const { addToComparison, isInComparison } = useComparisonStore();

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await axios.get<WishlistItem[]>(`${API_BASE}/favorites/user/${user.id}`);
        setWishlist(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [user]);

  const removeFromWishlist = async (productId: string) => {
    if (!user?.id) return;
    try {
      await axios.delete(`${API_BASE}/favorites/remove/${productId}/${user.id}`);
      setWishlist((prev) => prev.filter((fav) => fav.product._id !== productId));
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  };

  const addToCloset = async (productId: string) => {
    if (!user?.id) return;
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    try {
      const { data } = await axios.get(`${API_BASE}/closets/${user.id}`, { headers });
      let closetId = Array.isArray(data) && data[0] ? data[0]._id || data[0].id : null;
      if (!closetId) {
        const created = await axios.post(`${API_BASE}/closets`, { userId: user.id, name: "My closet" }, { headers });
        closetId = created.data._id || created.data.id;
      }
      await axios.post(`${API_BASE}/closet-items/${closetId}/items`, { productId }, { headers });
      toast({ title: "Added to closet", status: "success", duration: 1600, isClosable: true });
    } catch {
      toast({ title: "Could not add to closet", status: "error", duration: 2000, isClosable: true });
    }
  };

  if (!user?.id) {
    return (
      <Box px={{ base: 4, md: 8 }} py={12} maxW="720px" mx="auto">
        <Heading size="lg" mb={3}>Wishlist</Heading>
        <Text color={muted} mb={5}>Sign in to keep hearts from many brands in one list.</Text>
        <Button colorScheme="brand" onClick={() => navigate("/login")}>Sign in</Button>
      </Box>
    );
  }

  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 8 }} maxW="1280px" mx="auto" overflowX="hidden">
      <Flex justify="space-between" align={{ base: "start", md: "end" }} gap={4} wrap="wrap" mb={6}>
        <Box>
          <Text fontSize="xs" letterSpacing="0.16em" textTransform="uppercase" color="brand.600" mb={1}>
            Saved
          </Text>
          <Heading size="lg" mb={2}>Wishlist</Heading>
          <Text color={muted} maxW="52ch">
            Hearts you saved. Move a piece to your closet, compare, or open the brand store.
          </Text>
        </Box>
        <HStack>
          <Text fontSize="sm" color={muted}>
            {wishlist.length} {wishlist.length === 1 ? "heart" : "hearts"}
          </Text>
          <Button size="sm" variant="outline" onClick={() => navigate("/closet")}>
            Open closet
          </Button>
        </HStack>
      </Flex>

      {loading && (
        <SimpleGrid columns={{ base: 2, md: 3, xl: 4 }} spacing={4}>
          {[1, 2, 3, 4].map((n) => (
            <Skeleton key={n} height="340px" borderRadius="2xl" />
          ))}
        </SimpleGrid>
      )}

      {!loading && wishlist.length === 0 && (
        <Alert status="info" borderRadius="xl" alignItems="start">
          <AlertIcon />
          <Box>
            <Text fontWeight="600">Your wishlist is empty.</Text>
            <Text fontSize="sm" mt={1}>Tap the heart on a piece to save it here.</Text>
            <Button size="sm" mt={3} colorScheme="brand" onClick={() => navigate("/")}>
              Browse pieces
            </Button>
          </Box>
        </Alert>
      )}

      {!loading && wishlist.length > 0 && (
        <SimpleGrid columns={{ base: 2, md: 3, xl: 4 }} spacing={4}>
          {wishlist.map((item) => {
            const product = item.product;
            const store = brandStoreUrl(product.brand);
            return (
              <SavedLookCard
                key={item._id || product._id}
                to={`/products/${product._id}`}
                image={product.images?.[0]}
                title={product.title}
                brand={product.brand}
                price={product.price}
                occasion={product.occasion}
                colors={product.colors}
                actions={
                  <>
                    <LookAction label="Add to closet" icon={<FaArchive />} onClick={() => addToCloset(product._id)} />
                    <LookAction
                      label={isInComparison(product._id) ? "In compare" : "Compare"}
                      icon={<FaBalanceScale />}
                      onClick={() => {
                        addToComparison(product._id);
                        toast({ title: "Added to compare", status: "success", duration: 1500, isClosable: true });
                      }}
                      isDisabled={isInComparison(product._id)}
                    />
                    <LookAction label="View" icon={<FiEye />} to={`/products/${product._id}`} />
                    {store && (
                      <LookAction label={brandStoreLabel(product.brand)} icon={<FaExternalLinkAlt />} href={store} />
                    )}
                    <LookAction label="Remove" icon={<FaTrash />} onClick={() => removeFromWishlist(product._id)} />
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

export default WishlistPage;
