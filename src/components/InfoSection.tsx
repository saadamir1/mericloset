import { Box, Flex, Text, Icon, useColorModeValue } from "@chakra-ui/react";
import { FaBalanceScale, FaArchive, FaExternalLinkAlt } from "react-icons/fa";

const InfoSection = () => {
  const textColor = useColorModeValue("gray.900", "white");
  const subTextColor = useColorModeValue("gray.600", "gray.400");

  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      justify="space-evenly"
      align="center"
      bg="transparent"
      p={6}
      mt={0}
      position="relative"
    >
      <Box textAlign="center" p={3}>
        <Icon as={FaBalanceScale} boxSize={8} color="brand.500" />
        <Text mt={3} fontWeight="bold" fontSize={{ base: "lg", lg: "xl" }} color={textColor}>
          Compare brands
        </Text>
        <Text fontSize="md" color={subTextColor}>Price, colour, and details side by side</Text>
      </Box>
      <Box textAlign="center" p={3}>
        <Icon as={FaArchive} boxSize={8} color="brand.500" />
        <Text mt={3} fontWeight="bold" fontSize={{ base: "lg", lg: "xl" }} color={textColor}>
          Keep a closet
        </Text>
        <Text fontSize="md" color={subTextColor}>Save pieces you like from many stores</Text>
      </Box>
      <Box textAlign="center" p={3}>
        <Icon as={FaExternalLinkAlt} boxSize={8} color="brand.500" />
        <Text mt={3} fontWeight="bold" fontSize={{ base: "lg", lg: "xl" }} color={textColor}>
          Buy on the brand store
        </Text>
        <Text fontSize="md" color={subTextColor}>MeriCloset does not take the order</Text>
      </Box>
    </Flex>
  );
};

export default InfoSection;
