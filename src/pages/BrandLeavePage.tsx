import { Box, Button, Heading, Text, VStack, useColorModeValue } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const BrandLeavePage = () => {
  const muted = useColorModeValue("gray.600", "gray.400");

  return (
    <Box px={{ base: 4, md: 8 }} py={16} maxW="640px" mx="auto">
      <VStack spacing={4} align="start">
        <Heading size="lg">Purchase happens on the brand store</Heading>
        <Text color={muted}>
          MeriCloset is your closet for comparing pieces from different brands.
          Open a product, then use View on the brand store to buy there.
        </Text>
        <Button as={RouterLink} to="/closet" colorScheme="brand">
          Open my closet
        </Button>
        <Button as={RouterLink} to="/" variant="outline">
          Browse pieces
        </Button>
      </VStack>
    </Box>
  );
};

export default BrandLeavePage;
