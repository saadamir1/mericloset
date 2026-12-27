import { Badge, Box, Heading, HStack, LinkBox, LinkOverlay, Text, useColorModeValue } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE } from "../config";
import PieceImage from "./PieceImage";

const HomeFeatured = () => {
  const cardBg = useColorModeValue("white", "gray.800");
  const muted = useColorModeValue("gray.600", "gray.400");
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get(`${API_BASE}/products/featured`, { params: { limit: 8 } })
      .then(({ data }) => setItems(data.results || []))
      .catch(() => setItems([]));
  }, []);

  if (!items.length) return null;

  return (
    <Box mb={8}>
      <Heading size="md" mb={1}>
        Featured
      </Heading>
      <Text fontSize="sm" color={muted} mb={4}>
        Paid brand slots. Ask, For You, and compare stay unpaid.
      </Text>
      <HStack
        overflowX="auto"
        spacing={4}
        pb={2}
        align="stretch"
        sx={{
          scrollSnapType: "x mandatory",
          "&::-webkit-scrollbar": { height: "8px" },
        }}
      >
        {items.map((p) => {
          const id = p.id || p._id;
          return (
            <LinkBox
              key={id}
              minW={{ base: "168px", md: "210px" }}
              maxW={{ base: "168px", md: "210px" }}
              bg={cardBg}
              borderRadius="2xl"
              overflow="hidden"
              borderWidth="1px"
              scrollSnapAlign="start"
              _hover={{ shadow: "md" }}
            >
              <Box h="240px" bg="#f4f0ea" overflow="hidden">
                <PieceImage
                  src={p.images?.[0]}
                  alt={p.title}
                  title={p.title}
                  category={p.category}
                  colors={p.colors}
                  h="240px"
                  objectFit="contain"
                />
              </Box>
              <Box p={3}>
                <Badge colorScheme="orange" mb={2} borderRadius="full" px={2}>
                  Featured
                </Badge>
                <LinkOverlay as={RouterLink} to={`/products/${id}`} fontSize="sm" fontWeight="600" noOfLines={2}>
                  {p.title}
                </LinkOverlay>
                <Text fontSize="sm" mt={1} color={muted}>
                  {typeof p.brand === "string" ? p.brand : p.brand?.name}
                </Text>
                {p.price != null && (
                  <Text fontSize="sm" mt={1}>
                    Rs. {Math.floor(p.price)}
                  </Text>
                )}
              </Box>
            </LinkBox>
          );
        })}
      </HStack>
    </Box>
  );
};

export default HomeFeatured;
