import { useState, useEffect, useRef } from "react";
import {
  Box,
  Heading,
  SimpleGrid,
  Text,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  ModalHeader,
  useDisclosure,
  useColorModeValue,
  Image,
  Flex,
  Skeleton,
  Alert,
  AlertIcon,
  AlertTitle,
  Divider,
  useToast,
  HStack,
  Badge,
} from "@chakra-ui/react";
import { useParams, useNavigate } from "react-router-dom";
import { FaRulerCombined, FaHeart, FaArchive, FaBalanceScale, FaExternalLinkAlt } from "react-icons/fa";
import { brandStoreLabel, brandStoreUrl } from "../lib/brandStores";
import { isFeatured } from "../lib/featured";
import useComparisonStore from "../comparisonStore";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import useProduct from "../hooks/useProduct";
import ProductAttributes from "../components/ProductAttributes";
import ImageZoom from "../components/ImageZoom";
import sizeChartImg from "../assets/shalwarkameezsize.jpg";
import userStore from "../userStore";
import axios from "axios";
import ProductFeedbackSection from "../components/ProductFeedbackSection";
import { API_BASE, mediaUrl } from "../config";
import PieceImage from "../components/PieceImage";
import { pushRecentView } from "../intelligence/memory";
const baseURL = API_BASE;

interface RecommendedProduct {
  _id: string;
  title: string;
  price: number;
  images: string[];
  slug?: string;
}

const ProductDetailPage = () => {
  const { slug } = useParams();
  const { data: product, isLoading, error } = useProduct(slug!);
  const [mainImage, setMainImage] = useState<string | null>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedThumbnailIndex, setSelectedThumbnailIndex] = useState<number>(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [inCloset, setInCloset] = useState(false);
  const hasFetched = useRef(false);
  const { addToComparison, isInComparison } = useComparisonStore();
  const toast = useToast();
  const { user } = userStore();
  const navigate = useNavigate();
  const [recommendedProducts, setRecommendedProducts] = useState<RecommendedProduct[]>([]);
  const [recommendationsLoading, setRecommendationsLoading] = useState(true);
  const [aiExplain, setAiExplain] = useState<{ styleScore?: number; explanation?: string; model?: string | null } | null>(null);
  const [dupes, setDupes] = useState<RecommendedProduct[]>([]);
  const [similar, setSimilar] = useState<RecommendedProduct[]>([]);

  const cardBg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.700");

  useEffect(() => {
    if (product && product.images.length > 0) {
      setMainImage(mediaUrl(product.images[0]));
    }
  }, [product]);

  useEffect(() => {
    if (!user || !product || hasFetched.current) return;
    hasFetched.current = true;
    const fetchFavorites = async () => {
      try {
        const { data } = await axios.get(`${baseURL}/favorites/user/${user.id}`);
        setIsWishlisted(data.some((fav: any) => fav.product._id === product.id));
      } catch (error) {
        console.error("Error fetching favorites:", error);
      }
    };
    fetchFavorites();
  }, [product, user]);

  useEffect(() => {
    const uid = user?.id || user?._id;
    if (!uid || !product?.id) return;
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    axios
      .get(`${baseURL}/closets/${uid}`, { headers })
      .then(({ data }) => {
        const items = Array.isArray(data) && data[0]?.items ? data[0].items : [];
        setInCloset(items.some((item: any) => (item.product?._id || item.product) === product.id));
      })
      .catch(() => setInCloset(false));
  }, [product?.id, user?.id, user?._id]);

  useEffect(() => {
    if (!product?.id) return;
    pushRecentView({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images?.[0],
      brand: typeof product.brand === "string" ? product.brand : undefined,
    });

    const uid = user?.id || user?._id;
    if (!uid) return;
    axios
      .post(`${API_BASE}/tracking`, {
        userId: uid,
        productId: product.id,
        actionType: "viewed",
        device: "web",
      })
      .catch(() => {});
  }, [product?.id, user?.id]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!product?.id) return;
      try {
        const { data } = await axios.get(`${API_BASE}/intelligence/complete-the-look/${product.id}`);
        const look = Array.isArray(data) ? data : data.products || [];
        if (!look.length) throw new Error("empty look");
        setRecommendedProducts(look);
      } catch (error) {
        try {
          const { data } = await axios.get(`${baseURL}/products/${product.id}/recommendations-hybrid`);
          setRecommendedProducts(Array.isArray(data) ? data : data.products || []);
        } catch {
          console.error("Error fetching recommendations:", error);
        }
      } finally {
        setRecommendationsLoading(false);
      }
    };
    fetchRecommendations();
  }, [product]);

  useEffect(() => {
    if (!product?.id) return;
    let cancelled = false;
    (async () => {
      try {
        const profile = JSON.parse(localStorage.getItem("mc_style_profile") || "null");
        const [{ data: explain }, { data: dupeData }, { data: similarData }] = await Promise.all([
          axios.post(`${API_BASE}/intelligence/explain`, { productId: product.id, profile }),
          axios.get(`${API_BASE}/intelligence/dupes/${product.id}`),
          axios.get(`${API_BASE}/intelligence/similar/${product.id}`),
        ]);
        if (!cancelled) {
          setAiExplain(explain);
          setDupes(dupeData.products || []);
          setSimilar(similarData.products || []);
        }
      } catch {
        /* optional AI layer */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [product?.id]);

  const handleThumbnailClick = (image: string, index: number) => {
    setMainImage(mediaUrl(image));
    setSelectedThumbnailIndex(index);
  };

  const storeUrl = brandStoreUrl(typeof product?.brand === "string" ? product.brand : "");

  const handleWishlistToggle = async () => {
    if (!user || !user.id || !product?.id) {
      toast({ title: "Please log in to manage your wishlist.", status: "error", duration: 2000, isClosable: true });
      return;
    }
    try {
      if (!isWishlisted) {
        await axios.post(`${baseURL}/favorites/add`, { userId: user.id, productId: product.id });
        setIsWishlisted(true);
        toast({ title: "Added to wishlist", status: "success", duration: 2000, isClosable: true });
      } else {
        await axios.delete(`${baseURL}/favorites/remove/${product.id}/${user.id}`);
        setIsWishlisted(false);
        toast({ title: "Removed from wishlist", status: "info", duration: 2000, isClosable: true });
      }
    } catch (error) {
      console.error("Error updating wishlist:", error);
      toast({ title: "Error updating wishlist", status: "error", duration: 2000, isClosable: true });
    }
  };

  const handleAddToCloset = async () => {
    if (!user || !user.id || !product?.id) {
      toast({ title: "Please log in to use your closet.", status: "error", duration: 2000, isClosable: true });
      return;
    }
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    try {
      const { data } = await axios.get(`${baseURL}/closets/${user.id}`, { headers });
      let closetId = Array.isArray(data) && data[0] ? data[0]._id || data[0].id : null;
      if (!closetId) {
        const created = await axios.post(`${baseURL}/closets`, { userId: user.id, name: "My closet" }, { headers });
        closetId = created.data._id || created.data.id;
      }
      await axios.post(`${baseURL}/closet-items/${closetId}/items`, { productId: product.id }, { headers });
      setInCloset(true);
      toast({ title: inCloset ? "Already in closet" : "Added to closet", status: "success", duration: 2000, isClosable: true });
    } catch {
      toast({ title: "Could not add to closet", status: "error", duration: 2000, isClosable: true });
    }
  };

  const handleViewProduct = (slugOrId: string) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate(`/products/${slugOrId}`);
  };

  if (isLoading) {
    return (
      <Box padding={5}>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
          <Skeleton height="400px" borderRadius="lg" />
          <Skeleton height="400px" borderRadius="lg" />
        </SimpleGrid>
      </Box>
    );
  }

  if (error || !product) {
    return (
      <Alert status="error" flexDirection="column" alignItems="center" justifyContent="center" height="200px" borderRadius="lg" margin={5}>
        <AlertIcon />
        <AlertTitle>Product Not Available</AlertTitle>
      </Alert>
    );
  }

  return (
    <Box p={{ base: 4, md: 6 }}>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
        <Box>
          <ImageZoom src={mainImage || ""} alt={product.title} />
          <Flex mt={4} gap={2} overflowX="auto" pb={2}>
            {product.images.map((image, index) => (
              <Box key={index} cursor="pointer" onClick={() => handleThumbnailClick(image, index)}>
                <Image src={mediaUrl(image)} width="80px" height="80px" borderRadius="md" objectFit="cover" border="2px solid" borderColor={selectedThumbnailIndex === index ? "green.500" : "transparent"} />
              </Box>
            ))}
          </Flex>
        </Box>
        <Box>
          <Heading size="lg">{product.title}</Heading>
          {isFeatured(product) && (
            <Badge colorScheme="orange" mt={3} borderRadius="full" px={3} py={1}>
              Featured
            </Badge>
          )}
          {aiExplain?.styleScore != null && (
            <HStack mt={3} spacing={3} align="start">
              <Badge colorScheme="brand" fontSize="0.85rem" borderRadius="full" px={3} py={1}>
                Style fit {aiExplain.styleScore}
              </Badge>
              <Text fontSize="sm" color="gray.500" noOfLines={3}>
                {aiExplain.explanation}
                {aiExplain.model ? ` · ${aiExplain.model}` : ""}
              </Text>
            </HStack>
          )}
          <Text mt={2} color="gray.600">{product.description}</Text>
          <ProductAttributes product={product} />
          <Divider my={4} />

          <Text mt={4} fontSize="sm" color="gray.500">
            Save it, compare it, then buy on the brand store. MeriCloset does not take the order.
          </Text>
          <HStack spacing={3} mt={4} wrap="wrap">
            <Button onClick={handleAddToCloset} leftIcon={<FaArchive />} colorScheme="brand" variant={inCloset ? "outline" : "solid"}>
              {inCloset ? "In closet" : "Add to closet"}
            </Button>
            {storeUrl ? (
              <Button as="a" href={storeUrl} target="_blank" rel="noreferrer" rightIcon={<FaExternalLinkAlt />} variant="outline">
                {brandStoreLabel(typeof product.brand === "string" ? product.brand : "")}
              </Button>
            ) : (
              <Button isDisabled variant="outline">Brand store link not ready</Button>
            )}
          </HStack>
          <HStack spacing={3} mt={4} wrap="wrap">
            <Button onClick={onOpen} leftIcon={<FaRulerCombined />} variant="outline" colorScheme="green" size="sm">Size Chart</Button>
            <Button onClick={handleWishlistToggle} leftIcon={<FaHeart color={isWishlisted ? "red" : undefined} />} variant="outline" colorScheme={isWishlisted ? "red" : "green"} size="sm">
              {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            </Button>
            <Button
              leftIcon={<FaBalanceScale />}
              variant="outline"
              size="sm"
              onClick={() => {
                addToComparison(product.id);
                toast({ title: "Added to compare", status: "success", duration: 1500, isClosable: true });
              }}
              isDisabled={isInComparison(product.id)}
            >
              {isInComparison(product.id) ? "In compare" : "Compare"}
            </Button>
          </HStack>

        </Box>
      </SimpleGrid>

      <Modal isOpen={isOpen} onClose={onClose} size="xl" isCentered>
        <ModalOverlay />
        <ModalContent borderRadius="lg">
          <ModalHeader borderBottom="1px solid" borderColor={borderColor}>Size Chart</ModalHeader>
          <ModalCloseButton />
          <ModalBody p={6} display="flex" justifyContent="center">
            <Image src={sizeChartImg} alt="Size Chart" maxW="100%" />
          </ModalBody>
        </ModalContent>
      </Modal>
      {/* Add this new component */}
      <ProductFeedbackSection productId={product.id} />

      <Box mt={16} position="relative" textAlign="center">
        <Heading as="h2" size="lg" mb={6}>Complete the look</Heading>
        {recommendationsLoading ? (
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={5}>
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} height="250px" borderRadius="lg" />
            ))}
          </SimpleGrid>
        ) : (
          <Box position="relative">
            <Swiper
              slidesPerView={2}
              spaceBetween={20}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              navigation={{ nextEl: ".swiper-button-next-custom", prevEl: ".swiper-button-prev-custom" }}
              modules={[Navigation, Autoplay]}
              breakpoints={{ 640: { slidesPerView: 2 }, 768: { slidesPerView: 3 }, 1024: { slidesPerView: 4 } }}
            >
              {recommendedProducts.map((rec) => (
                <SwiperSlide key={rec._id}>
                  <Box border="1px solid" borderColor={borderColor} borderRadius="lg" p={3} bg={cardBg} h="340px" display="flex" flexDirection="column" justifyContent="space-between" alignItems="center" transition="transform 0.3s ease" _hover={{ transform: "scale(1.05)" }}>
                    <PieceImage src={rec.images?.[0]} alt={rec.title} title={rec.title} h="200px" objectFit="contain" borderRadius="md" />
                    <Text fontWeight="bold" noOfLines={2} textAlign="center">{rec.title}</Text>
                    <Text color="green.500" fontWeight="semibold">Rs. {rec.price}</Text>
                    <Button size="sm" colorScheme="green" mt={2} onClick={() => handleViewProduct(rec.slug ?? rec._id)}>View Product</Button>
                  </Box>
                </SwiperSlide>
              ))}
            </Swiper>
            <Button className="swiper-button-prev-custom" position="absolute" top="50%" left="-5" zIndex={10} transform="translateY(-50%)" bg="green.500" color="white" borderRadius="full" _hover={{ bg: "green.600" }}>‹</Button>
            <Button className="swiper-button-next-custom" position="absolute" top="50%" right="-5" zIndex={10} transform="translateY(-50%)" bg="green.500" color="white" borderRadius="full" _hover={{ bg: "green.600" }}>›</Button>
          </Box>
        )}
      </Box>

      {similar.length > 0 && (
        <Box mt={12}>
          <Heading as="h2" size="md" mb={4} textAlign="center">
            Similar pieces
          </Heading>
          <Text textAlign="center" color="gray.500" mb={5} fontSize="sm">
            Nearest looks by meaning, with a lift for the same kind of piece
          </Text>
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
            {similar.slice(0, 4).map((d) => (
              <Box
                key={d._id}
                borderWidth="1px"
                borderColor={borderColor}
                borderRadius="lg"
                p={3}
                bg={cardBg}
                cursor="pointer"
                onClick={() => handleViewProduct(d.slug ?? d._id)}
              >
                <PieceImage src={d.images?.[0]} alt={d.title} title={d.title} h="140px" objectFit="cover" borderRadius="md" />
                <Text fontSize="sm" fontWeight="600" noOfLines={2}>{d.title}</Text>
                <Text color="brand.500" fontWeight="bold">Rs. {d.price}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      )}

      {dupes.length > 0 && (
        <Box mt={12}>
          <Heading as="h2" size="md" mb={4} textAlign="center">
            Smarter value picks
          </Heading>
          <Text textAlign="center" color="gray.500" mb={5} fontSize="sm">
            Similar vibe at a lower price (content + color match)
          </Text>
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
            {dupes.slice(0, 4).map((d) => (
              <Box
                key={d._id}
                borderWidth="1px"
                borderColor={borderColor}
                borderRadius="lg"
                p={3}
                bg={cardBg}
                cursor="pointer"
                onClick={() => handleViewProduct(d.slug ?? d._id)}
              >
                <PieceImage src={d.images?.[0]} alt={d.title} title={d.title} h="140px" objectFit="cover" borderRadius="md" />
                <Text fontSize="sm" fontWeight="600" noOfLines={2}>{d.title}</Text>
                <Text color="brand.500" fontWeight="bold">Rs. {d.price}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      )}
    </Box>
  );
};

export default ProductDetailPage;
