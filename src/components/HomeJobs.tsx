import { Box, Flex, Heading, Icon, SimpleGrid, Text, useColorModeValue } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { MdAutoAwesome, MdCheckroom, MdCompareArrows, MdStyle } from "react-icons/md";

const HomeJobs = () => {
  const muted = useColorModeValue("gray.600", "gray.400");
  const cardBg = useColorModeValue("white", "gray.800");
  const line = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const text = useColorModeValue("gray.900", "white");

  const jobs = [
    {
      title: "Compare looks",
      hint: "Price and colour, side by side",
      to: "/compare",
      icon: MdCompareArrows,
      well: "linear-gradient(145deg, #14b8a6 0%, #0f766e 100%)",
    },
    {
      title: "Open closet",
      hint: "Save pieces from many brands",
      to: "/closet",
      icon: MdCheckroom,
      well: "linear-gradient(145deg, #f59e0b 0%, #c2410c 100%)",
    },
    {
      title: "Ask the closet",
      hint: "Type a look in plain words",
      to: "/shop",
      icon: MdAutoAwesome,
      well: "linear-gradient(145deg, #8b5cf6 0%, #6d28d9 100%)",
    },
    {
      title: "Build an outfit",
      hint: "Put a look together",
      to: "/outfit-builder",
      icon: MdStyle,
      well: "linear-gradient(145deg, #f43f5e 0%, #be185d 100%)",
    },
  ];

  return (
    <Box mb={10}>
      <Heading size="md" mb={1}>
        Start here
      </Heading>
      <Text fontSize="sm" color={muted} mb={4}>
        Compare, save, ask, or build a look. Purchase stays on the brand store.
      </Text>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={3}>
        {jobs.map((job) => (
          <Flex
            key={job.title}
            as={RouterLink}
            to={job.to}
            align="center"
            gap={3}
            bg={cardBg}
            borderWidth="1px"
            borderColor={line}
            borderRadius="xl"
            px={3}
            py={3}
            _hover={{ shadow: "md", textDecoration: "none", transform: "translateY(-2px)" }}
            transition="transform .15s, box-shadow .15s"
          >
            <Flex
              w="44px"
              h="44px"
              flexShrink={0}
              borderRadius="full"
              bg={job.well}
              align="center"
              justify="center"
              color="white"
            >
              <Icon as={job.icon} boxSize={5} />
            </Flex>
            <Box>
              <Text fontWeight="700" color={text} fontSize="sm">
                {job.title}
              </Text>
              <Text fontSize="xs" color={muted} mt={0.5}>
                {job.hint}
              </Text>
            </Box>
          </Flex>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default HomeJobs;
