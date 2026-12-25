import { Box, Flex, Heading, Icon, Text, Wrap, WrapItem, useColorModeValue } from "@chakra-ui/react";
import { IconType } from "react-icons";
import { FaShoePrints } from "react-icons/fa";
import { MdCheckroom, MdContentCut, MdMan, MdWatch } from "react-icons/md";
import useCategories from "../hooks/useCategories";
import useProductQueryStore from "../store";
import Category from "../entities/Category";

const LOOK: Record<string, { bg: string; icon: IconType }> = {
  Unstitched: { bg: "#4d7c0f", icon: MdContentCut },
  "Ready to wear": { bg: "#0f766e", icon: MdCheckroom },
  Menswear: { bg: "#1e3a8a", icon: MdMan },
  Footwear: { bg: "#b45309", icon: FaShoePrints },
  Accessories: { bg: "#a21caf", icon: MdWatch },
};

const HomeCategories = () => {
  const { data } = useCategories();
  const setCategoryID = useProductQueryStore((s) => s.setCategoryID);
  const resetFilters = useProductQueryStore((s) => s.resetFilters);
  const muted = useColorModeValue("gray.600", "gray.400");
  const categories: Category[] = Array.isArray(data) ? data : (data as { results?: Category[] })?.results || [];

  if (!categories.length) return null;

  const openCategory = (id: string) => {
    resetFilters();
    setCategoryID(id);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box mb={10}>
      <Heading size="md" mb={1}>
        Shop by type
      </Heading>
      <Text fontSize="sm" color={muted} mb={4}>
        Jump to a clothing type in the catalog.
      </Text>
      <Wrap spacing={3}>
        {categories.map((category) => {
          const look = LOOK[category.name] || { bg: "#334155", icon: MdCheckroom };
          return (
            <WrapItem key={category._id}>
              <Flex
                as="button"
                type="button"
                onClick={() => openCategory(category._id)}
                align="center"
                gap={2}
                bg={look.bg}
                color="white"
                borderRadius="full"
                px={4}
                py={2.5}
                _hover={{ transform: "translateY(-2px)", shadow: "md" }}
                transition="transform .15s, box-shadow .15s"
              >
                <Icon as={look.icon} boxSize={4} />
                <Text fontWeight="700" fontSize="sm">
                  {category.name}
                </Text>
              </Flex>
            </WrapItem>
          );
        })}
      </Wrap>
    </Box>
  );
};

export default HomeCategories;
