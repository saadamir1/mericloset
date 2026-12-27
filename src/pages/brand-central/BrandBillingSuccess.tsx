import { useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../../config";
import useUserStore from "../../userStore";
import usePortalColors from "../../hooks/usePortalColors";
import PieceImage from "../../components/PieceImage";

type Plan = { days: number; amountPkr: number };
type Piece = { id: string; title: string; images?: string[] };

const BrandBillingSuccess = () => {
  const { pageBg, heading, text, muted, border, cardBg } = usePortalColors();
  const { token } = useUserStore();
  const [params] = useSearchParams();
  const [status, setStatus] = useState("Confirming payment…");
  const [ok, setOk] = useState(false);
  const [failed, setFailed] = useState(false);
  const [title, setTitle] = useState<string | null>(null);
  const [until, setUntil] = useState<string | null>(null);
  const [image, setImage] = useState<string | undefined>();
  const [plan, setPlan] = useState<Plan | null>(null);

  useEffect(() => {
    const sessionId = params.get("session_id");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    if (!sessionId) {
      setFailed(true);
      setStatus("Missing Stripe session.");
      return;
    }
    axios
      .post(`${API_BASE}/billing/confirm`, { sessionId }, { headers })
      .then(async ({ data }) => {
        setOk(true);
        setTitle(data.title || null);
        setUntil(data.featuredUntil || null);
        setStatus("Payment confirmed. The Featured listing is live.");
        try {
          const me = await axios.get(`${API_BASE}/billing/me`, { headers });
          setPlan(me.data.plan || null);
          const piece = (me.data.products || []).find(
            (p: Piece) => p.id === data.productId || p.title === data.title,
          );
          if (piece?.images?.[0]) setImage(piece.images[0]);
        } catch {
          /* receipt still works without the catalog image */
        }
      })
      .catch((err) => {
        setFailed(true);
        setStatus(err.response?.data?.message || "Could not confirm payment.");
      });
  }, [params, token]);

  return (
    <Box bg={pageBg} color={text}>
      <Flex justify="space-between" align="start" gap={4} mb={6} wrap="wrap">
        <Box>
          <Heading size="md" color={heading} mb={1}>
            {ok ? "Featured listing is live" : "Payment"}
          </Heading>
          <Text color={muted} maxW="52ch">
            {status}
          </Text>
        </Box>
        <Badge colorScheme={ok ? "green" : failed ? "orange" : "gray"} borderRadius="full" px={3} py={1}>
          {ok ? "Paid" : failed ? "Not confirmed" : "Pending"}
        </Badge>
      </Flex>

      <Box p={5} maxW="560px" borderWidth="1px" borderRadius="xl" borderColor={border} bg={cardBg}>
        <HStack justify="space-between" mb={4}>
          <Heading size="sm" color={heading}>
            Receipt
          </Heading>
          <Badge colorScheme="orange" borderRadius="full">
            Paid slot
          </Badge>
        </HStack>

        {ok && title && (
          <HStack spacing={3} mb={4} align="start">
            <Box w="72px" h="72px" borderRadius="md" overflow="hidden" bg="#f4f0ea" flexShrink={0}>
              <PieceImage src={image} alt={title} title={title} h="72px" objectFit="cover" />
            </Box>
            <Box>
              <Text fontWeight="600">{title}</Text>
              <Text fontSize="sm" color={muted}>
                {plan ? `${plan.days}-day Featured listing` : "Featured listing"}
              </Text>
            </Box>
          </HStack>
        )}

        {ok && (
          <VStack align="stretch" spacing={2} mb={5}>
            {plan && (
              <Flex justify="space-between">
                <Text color={muted}>Amount</Text>
                <Text>Rs. {plan.amountPkr.toLocaleString()}</Text>
              </Flex>
            )}
            {until && (
              <Flex justify="space-between" gap={3}>
                <Text color={muted}>Featured until</Text>
                <Text textAlign="right">{new Date(until).toLocaleString()}</Text>
              </Flex>
            )}
            <Divider borderColor={border} />
            <Text fontSize="sm" color={muted}>
              Shoppers still buy on your brand store. Ask, For You, and compare stay unpaid.
            </Text>
          </VStack>
        )}

        <HStack>
          <Button as={RouterLink} to="/brand/billing" colorScheme="brand">
            Back to billing
          </Button>
          <Button as={RouterLink} to="/" variant="outline">
            View shop
          </Button>
        </HStack>
      </Box>
    </Box>
  );
};

export default BrandBillingSuccess;
