import { useEffect, useState } from "react";
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Heading,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import axios from "axios";
import { API_BASE, mediaUrl } from "../config";
import useUserStore from "../userStore";

type ClosetItem = {
  _id: string;
  customNotes?: string;
  product?: {
    _id: string;
    title?: string;
    price?: number;
    images?: string[];
  };
};

const ClosetPage = () => {
  const { user, isLoggedIn } = useUserStore();
  const uid = user.id || user._id;
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [closetId, setClosetId] = useState<string | null>(null);
  const [items, setItems] = useState<ClosetItem[]>([]);
  const cardBg = useColorModeValue("white", "gray.800");
  const muted = useColorModeValue("gray.600", "gray.400");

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
        setClosetId(closets[0]._id || closets[0].id);
        setItems(closets[0].items || []);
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

  const removeItem = async (itemId: string) => {
    if (!closetId) return;
    try {
      await axios.delete(`${API_BASE}/closet-items/${closetId}/items/${itemId}`, { headers: auth() });
      setItems((prev) => prev.filter((item) => item._id !== itemId));
    } catch {
      toast({ title: "Could not remove that piece.", status: "error", duration: 2500, isClosable: true });
    }
  };

  if (!isLoggedIn) {
    return (
      <Box px={{ base: 4, md: 8 }} py={10} maxW="900px" mx="auto">
        <Heading size="lg" mb={3}>My closet</Heading>
        <Text color={muted} mb={4}>Sign in to keep pieces you already own or plan to wear.</Text>
        <Button as={RouterLink} to="/login">Sign in</Button>
      </Box>
    );
  }

  return (
    <Box px={{ base: 4, md: 8 }} py={8} maxW="1200px" mx="auto">
      <Heading size="lg" mb={2}>My closet</Heading>
      <Text color={muted} mb={6}>Pieces you saved from the catalog. Open a product and tap Add to closet.</Text>
      {loading && <Spinner color="brand.500" />}
      {!loading && items.length === 0 && (
        <Alert status="info" borderRadius="md">
          <AlertIcon />
          Your closet is empty. Browse the catalog and add a piece you like.
        </Alert>
      )}
      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mt={4}>
        {items.map((item) => {
          const product = item.product;
          const id = product?._id;
          return (
            <Box key={item._id} bg={cardBg} borderWidth="1px" borderRadius="xl" overflow="hidden">
              <Image src={mediaUrl(product?.images?.[0])} alt={product?.title || "Closet item"} h="180px" w="100%" objectFit="cover" />
              <Box p={3}>
                <Text fontWeight="600" noOfLines={2}>{product?.title || "Saved piece"}</Text>
                {product?.price != null && <Text fontSize="sm" mt={1}>Rs. {product.price}</Text>}
                {item.customNotes && <Text fontSize="xs" color={muted} mt={1}>{item.customNotes}</Text>}
                <Button as={RouterLink} to={id ? `/products/${id}` : "/"} size="sm" mt={3} mr={2}>View</Button>
                <Button size="sm" mt={3} variant="outline" onClick={() => removeItem(item._id)}>Remove</Button>
              </Box>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
};

export default ClosetPage;
