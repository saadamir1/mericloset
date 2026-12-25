import { Box, Flex, Text, Icon, SimpleGrid, useColorModeValue } from "@chakra-ui/react";
import { MdCompareArrows, MdCheckroom, MdStorefront } from "react-icons/md";
import { Link as RouterLink } from "react-router-dom";

const FACTS = [
  {
    icon: MdCompareArrows,
    title: "Compare brands",
    detail: "Price, colour, and details side by side",
    to: "/compare",
    well: "linear-gradient(145deg, #14b8a6 0%, #0f766e 100%)",
  },
  {
    icon: MdCheckroom,
    title: "Keep a closet",
    detail: "Save pieces you like from many stores",
    to: "/closet",
    well: "linear-gradient(145deg, #f59e0b 0%, #c2410c 100%)",
  },
  {
    icon: MdStorefront,
    title: "Buy on the brand store",
    detail: "MeriCloset does not take the order",
    to: "/about-us",
    well: "linear-gradient(145deg, #f43f5e 0%, #9f1239 100%)",
  },
];

const InfoSection = () => {
  const textColor = useColorModeValue("gray.900", "white");
  const subTextColor = useColorModeValue("gray.600", "gray.400");
  const cardBg = useColorModeValue("white", "gray.800");
  const line = useColorModeValue("blackAlpha.100", "whiteAlpha.200");

  return (
    <Box px={{ base: 4, md: 8 }} py={8}>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} maxW="1600px" mx="auto">
        {FACTS.map((fact) => (
          <Flex
            key={fact.title}
            as={RouterLink}
            to={fact.to}
            direction="column"
            align="flex-start"
            bg={cardBg}
            borderWidth="1px"
            borderColor={line}
            borderRadius="2xl"
            p={5}
            _hover={{ shadow: "md", textDecoration: "none", transform: "translateY(-2px)" }}
            transition="transform .15s, box-shadow .15s"
          >
            <Flex
              w="48px"
              h="48px"
              borderRadius="xl"
              bg={fact.well}
              align="center"
              justify="center"
              color="white"
              boxShadow="md"
            >
              <Icon as={fact.icon} boxSize={6} />
            </Flex>
            <Text mt={3} fontWeight="bold" fontSize="lg" color={textColor}>
              {fact.title}
            </Text>
            <Text fontSize="sm" color={subTextColor} mt={1}>
              {fact.detail}
            </Text>
          </Flex>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default InfoSection;
