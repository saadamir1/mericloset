import { useEffect, useState } from "react";
import { Box, Heading, SimpleGrid, Stat, StatLabel, StatNumber, Text } from "@chakra-ui/react";
import axios from "axios";
import { API_BASE } from "../../config";
import useUserStore from "../../userStore";
import usePortalColors from "../../hooks/usePortalColors";

const BrandAnalytics = () => {
  const { pageBg, heading, text, muted, border, cardBg } = usePortalColors();
  const { user } = useUserStore();
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/products`, { params: { limit: 1 } });
        setCount(typeof data.count === "number" ? data.count : (data.results || []).length);
      } catch {
        setError("Could not load catalog stats.");
      }
    };
    load();
  }, []);

  return (
    <Box p={6} bg={pageBg} color={text} minHeight="100vh">
      <Heading size="md" mb={2} color={heading}>Catalog snapshot</Heading>
      <Text mb={6} color={muted}>Live counts from the product API for {user.username || "this brand"}.</Text>
      {error && <Text color="red.500">{error}</Text>}
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
        <Stat p={4} borderWidth="1px" borderRadius="lg" borderColor={border} bg={cardBg}>
          <StatLabel>Products in catalog</StatLabel>
          <StatNumber>{count == null ? "—" : count}</StatNumber>
        </Stat>
      </SimpleGrid>
    </Box>
  );
};

export default BrandAnalytics;
