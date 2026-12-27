import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../../config";
import useUserStore from "../../userStore";
import usePortalColors from "../../hooks/usePortalColors";
import PieceImage from "../../components/PieceImage";

type Plan = { id: string; name: string; days: number; amountPkr: number };
type Piece = {
  id: string;
  title: string;
  price?: number;
  images?: string[];
  featured: boolean;
  featuredUntil?: string | null;
};
type Payment = {
  id?: string;
  _id?: string;
  status: string;
  amountPkr: number;
  createdAt?: string;
  featuredUntil?: string | null;
  product?: { title?: string };
};

const BrandBilling = () => {
  const { pageBg, heading, text, muted, border, cardBg, inputBg } = usePortalColors();
  const { token } = useUserStore();
  const toast = useToast();
  const [params] = useSearchParams();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [brand, setBrand] = useState("");
  const [products, setProducts] = useState<Piece[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [productId, setProductId] = useState("");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const selected = useMemo(
    () => products.find((p) => p.id === productId) || null,
    [products, productId],
  );
  const liveFeatured = products.filter((p) => p.featured);
  const paidPayments = payments.filter((row) => row.status === "paid");
  const shownPayments = (paidPayments.length ? paidPayments : payments).slice(0, 5);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/billing/me`, { headers });
        setPlan(data.plan);
        setBrand(data.brand);
        setProducts(data.products || []);
        setPayments(data.payments || []);
        const firstOpen = (data.products || []).find((p: Piece) => !p.featured) || data.products?.[0];
        if (firstOpen) setProductId(firstOpen.id);
      } catch (err: any) {
        setError(err.response?.data?.message || "Could not load billing.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  const pay = async () => {
    if (!productId) return;
    setPaying(true);
    try {
      const { data } = await axios.post(`${API_BASE}/billing/checkout`, { productId }, { headers });
      if (data.url) window.location.href = data.url;
      else toast({ title: "Stripe did not return a checkout page.", status: "error" });
    } catch (err: any) {
      toast({ title: err.response?.data?.message || "Could not start Stripe Checkout.", status: "error" });
    } finally {
      setPaying(false);
    }
  };

  return (
    <Box bg={pageBg} color={text}>
      <Flex justify="space-between" align="start" gap={4} mb={6} wrap="wrap">
        <Box>
          <Heading size="md" color={heading} mb={1}>
            Billing
          </Heading>
          <Text color={muted} maxW="52ch">
            Feature one piece on the shop Featured row. Ask, For You, and compare stay unpaid.
          </Text>
        </Box>
        <Badge colorScheme="orange" borderRadius="full" px={3} py={1}>
          Stripe test mode
        </Badge>
      </Flex>

      {params.get("canceled") && (
        <Box mb={4} p={3} borderWidth="1px" borderRadius="lg" borderColor="orange.300" bg={cardBg}>
          <Text color="orange.300">Checkout was canceled. No charge was made.</Text>
        </Box>
      )}
      {error && (
        <Text color="red.400" mb={4}>
          {error}
        </Text>
      )}
      {loading && <Text color={muted}>Loading billing…</Text>}

      {!loading && plan && (
        <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={5} alignItems="start">
          <Box p={5} borderWidth="1px" borderRadius="xl" borderColor={border} bg={cardBg}>
            <HStack justify="space-between" mb={4}>
              <Heading size="sm" color={heading}>
                Choose a piece
              </Heading>
              <Text fontSize="sm" color={muted}>
                {brand}
              </Text>
            </HStack>
            <VStack align="stretch" spacing={3}>
              {products.map((p) => {
                const active = p.id === productId;
                return (
                  <Flex
                    key={p.id}
                    as="button"
                    type="button"
                    onClick={() => setProductId(p.id)}
                    textAlign="left"
                    gap={3}
                    p={3}
                    borderWidth="1px"
                    borderRadius="lg"
                    borderColor={active ? "teal.300" : border}
                    bg={active ? inputBg : "transparent"}
                    _hover={{ borderColor: "teal.300" }}
                  >
                    <Box w="56px" h="56px" borderRadius="md" overflow="hidden" flexShrink={0} bg="#f4f0ea">
                      <PieceImage src={p.images?.[0]} alt={p.title} title={p.title} h="56px" objectFit="cover" />
                    </Box>
                    <Box flex="1" minW={0}>
                      <Text fontWeight="600" noOfLines={1}>
                        {p.title}
                      </Text>
                      <Text fontSize="sm" color={muted}>
                        {p.price != null ? `Rs. ${Math.floor(p.price)}` : "Catalog piece"}
                      </Text>
                    </Box>
                    {p.featured && (
                      <Badge colorScheme="orange" alignSelf="center" borderRadius="full">
                        Live
                      </Badge>
                    )}
                  </Flex>
                );
              })}
            </VStack>
          </Box>

          <VStack align="stretch" spacing={5}>
            <Box p={5} borderWidth="1px" borderRadius="xl" borderColor={border} bg={cardBg}>
              <HStack justify="space-between" mb={3}>
                <Heading size="sm" color={heading}>
                  Order summary
                </Heading>
                <Badge colorScheme="orange" borderRadius="full">
                  Paid slot
                </Badge>
              </HStack>
              {selected && (
                <HStack spacing={3} mb={4} align="start">
                  <Box w="72px" h="72px" borderRadius="md" overflow="hidden" bg="#f4f0ea">
                    <PieceImage
                      src={selected.images?.[0]}
                      alt={selected.title}
                      title={selected.title}
                      h="72px"
                      objectFit="cover"
                    />
                  </Box>
                  <Box>
                    <Text fontWeight="600">{selected.title}</Text>
                    <Text fontSize="sm" color={muted}>
                      {plan.days}-day Featured listing
                    </Text>
                  </Box>
                </HStack>
              )}
              <VStack align="stretch" spacing={2} mb={4}>
                <Flex justify="space-between">
                  <Text color={muted}>Featured listing</Text>
                  <Text>Rs. {plan.amountPkr.toLocaleString()}</Text>
                </Flex>
                <Flex justify="space-between">
                  <Text color={muted}>Duration</Text>
                  <Text>{plan.days} days</Text>
                </Flex>
                <Divider borderColor={border} />
                <Flex justify="space-between" fontWeight="700">
                  <Text>Total</Text>
                  <Text>Rs. {plan.amountPkr.toLocaleString()}</Text>
                </Flex>
              </VStack>
              <Button
                colorScheme="brand"
                size="lg"
                w="full"
                onClick={pay}
                isLoading={paying}
                isDisabled={!productId}
              >
                Pay with Stripe
              </Button>
              <Text fontSize="xs" color={muted} mt={3}>
                Card payment is handled by Stripe. Shoppers still buy on your brand store.
              </Text>
            </Box>

            {liveFeatured.length > 0 && (
              <Box p={5} borderWidth="1px" borderRadius="xl" borderColor={border} bg={cardBg}>
                <Heading size="sm" color={heading} mb={3}>
                  Live featured
                </Heading>
                <VStack align="stretch" spacing={2}>
                  {liveFeatured.map((p) => (
                    <Flex key={p.id} justify="space-between" gap={3}>
                      <Text noOfLines={1}>{p.title}</Text>
                      <Text fontSize="sm" color={muted} whiteSpace="nowrap">
                        until {p.featuredUntil ? new Date(p.featuredUntil).toLocaleDateString() : "—"}
                      </Text>
                    </Flex>
                  ))}
                </VStack>
              </Box>
            )}

            {shownPayments.length > 0 && (
              <Box p={5} borderWidth="1px" borderRadius="xl" borderColor={border} bg={cardBg}>
                <Heading size="sm" color={heading} mb={3}>
                  Recent payments
                </Heading>
                <VStack align="stretch" spacing={2}>
                  {shownPayments.map((payRow) => (
                    <Flex key={payRow.id || payRow._id} justify="space-between" gap={3}>
                      <Box minW={0}>
                        <Text noOfLines={1}>{payRow.product?.title || "Featured listing"}</Text>
                        <Text fontSize="xs" color={muted}>
                          {payRow.createdAt ? new Date(payRow.createdAt).toLocaleString() : ""}
                        </Text>
                      </Box>
                      <Box textAlign="right">
                        <Text>Rs. {payRow.amountPkr}</Text>
                        <Badge
                          colorScheme={payRow.status === "paid" ? "green" : "gray"}
                          borderRadius="full"
                        >
                          {payRow.status}
                        </Badge>
                      </Box>
                    </Flex>
                  ))}
                </VStack>
              </Box>
            )}
          </VStack>
        </SimpleGrid>
      )}
    </Box>
  );
};

export default BrandBilling;
