import {
  Box,
  VStack,
  Text,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Heading,
  Link,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const FAQ = () => {
  const bgColor = useColorModeValue("gray.50", "gray.800");
  const headingColor = useColorModeValue("teal.700", "teal.300");
  const textColor = useColorModeValue("gray.700", "gray.200");
  const linkColor = useColorModeValue("teal.500", "teal.200");
  const accordionBg = useColorModeValue("white", "gray.700");
  const accordionBorderColor = useColorModeValue("gray.200", "gray.600");

  const items = [
    {
      q: "What is MeriCloset?",
      a: "MeriCloset is your closet across brands. You can browse pieces from different stores, compare them in one place, save the ones you like, and then open the brand store to buy.",
    },
    {
      q: "Do I buy on MeriCloset?",
      a: "No. MeriCloset does not take payment or place the order. After you choose a piece, use View on the brand store.",
    },
    {
      q: "What is the closet for?",
      a: "The closet keeps pieces you want to remember. You can add a note, filter by brand, and compare saved pieces without opening each brand site again.",
    },
    {
      q: "How is closet different from wishlist?",
      a: "Wishlist is a quick heart list. Closet is the curated set you plan around, with notes and compare.",
    },
    {
      q: "Can I compare a black shirt from two brands?",
      a: "Yes. Add up to 3 pieces to Compare and see brand, price, colour, and size together.",
    },
    {
      q: "How can I contact support?",
      a: "Email support@mericloset.com or use the contact form.",
    },
  ];

  return (
    <Box as="main" bg={bgColor} py={10} px={5} minHeight="100vh">
      <VStack spacing={8} maxWidth="800px" mx="auto">
        <Heading as="h1" size="2xl" color={headingColor} fontWeight="bold" textAlign="center">
          Frequently Asked Questions
        </Heading>

        <Accordion
          allowMultiple
          width="100%"
          bg={accordionBg}
          borderRadius="lg"
          shadow="lg"
          border="1px solid"
          borderColor={accordionBorderColor}
        >
          {items.map((item) => (
            <AccordionItem key={item.q}>
              <h2>
                <AccordionButton>
                  <Box flex="1" textAlign="left" fontWeight="semibold" fontSize="lg" color={headingColor}>
                    {item.q}
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h2>
              <AccordionPanel pb={4} fontSize="md" lineHeight="1.8" color={textColor}>
                {item.a}
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>

        <Text fontSize="md" color={textColor} textAlign="center" mt={8}>
          Didn't find the answer you were looking for?{" "}
          <Link as={RouterLink} to="/contact-us" color={linkColor} fontWeight="medium" cursor="pointer">
            Contact us
          </Link>{" "}
          for more assistance.
        </Text>
      </VStack>
    </Box>
  );
};

export default FAQ;
