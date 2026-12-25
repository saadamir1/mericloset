import { Box, Flex, Grid, Heading, HStack, Icon, Text, VStack, useColorModeValue } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { MdCheckroom, MdDiamond, MdLocalFlorist, MdWork, MdWbSunny } from "react-icons/md";
import { BRAND_STORES } from "../lib/brandStores";
import useProductQueryStore from "../store";

const BRAND_LOOK: Record<string, { bg: string; mark: string; line: string }> = {
  Khaadi: { bg: "linear-gradient(160deg, #0f766e 0%, #115e59 100%)", mark: "K", line: "Lawn and ready-to-wear" },
  "J.": { bg: "linear-gradient(160deg, #9f1239 0%, #4c0519 100%)", mark: "J", line: "Festive eastern wear" },
  Sapphire: { bg: "linear-gradient(160deg, #1d4ed8 0%, #1e3a8a 100%)", mark: "S", line: "Unstitched and pret" },
  "Gul Ahmed": { bg: "linear-gradient(160deg, #b45309 0%, #78350f 100%)", mark: "G", line: "Lawn classics" },
  Outfitters: { bg: "linear-gradient(160deg, #334155 0%, #0f172a 100%)", mark: "O", line: "Casual and footwear" },
};

const OCCASIONS = [
  { title: "Eid", q: "eid lawn", hint: "Lawn and festive", icon: MdWbSunny, bg: "linear-gradient(160deg, #059669 0%, #065f46 100%)" },
  { title: "Wedding", q: "wedding formal", hint: "Formal pieces", icon: MdDiamond, bg: "linear-gradient(160deg, #e11d48 0%, #9f1239 100%)" },
  { title: "Office", q: "office smart", hint: "Smart everyday", icon: MdWork, bg: "linear-gradient(160deg, #2563eb 0%, #1e40af 100%)" },
  { title: "Casual", q: "casual day", hint: "Easy day looks", icon: MdCheckroom, bg: "linear-gradient(160deg, #d97706 0%, #92400e 100%)" },
  { title: "Mehndi", q: "mehndi colour", hint: "Colour and jewellery", icon: MdLocalFlorist, bg: "linear-gradient(160deg, #ca8a04 0%, #854d0e 100%)" },
];

const HomeDiscover = () => {
  const navigate = useNavigate();
  const setBrandID = useProductQueryStore((s) => s.setBrandID);
  const resetFilters = useProductQueryStore((s) => s.resetFilters);
  const muted = useColorModeValue("gray.600", "gray.400");
  const text = useColorModeValue("gray.900", "white");

  const openBrand = (name: string) => {
    resetFilters();
    setBrandID(name);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openOccasion = (q: string) => navigate(`/shop?q=${encodeURIComponent(q)}`);

  return (
    <Box mb={10}>
      <Heading size="md" mb={1}>
        Shop by brand
      </Heading>
      <Text fontSize="sm" color={muted} mb={5}>
        Open a brand in the catalog. Purchase stays on that store.
      </Text>
      <HStack
        overflowX="auto"
        spacing={{ base: 5, md: 8 }}
        pb={2}
        justify={{ base: "flex-start", md: "space-between" }}
        sx={{ "&::-webkit-scrollbar": { height: "8px" } }}
      >
        {Object.keys(BRAND_STORES).map((name) => {
          const look = BRAND_LOOK[name];
          return (
            <VStack
              key={name}
              as="button"
              type="button"
              onClick={() => openBrand(name)}
              minW="108px"
              spacing={2}
              _hover={{ transform: "translateY(-3px)" }}
              transition="transform .15s"
            >
              <Flex
                w="76px"
                h="76px"
                borderRadius="full"
                bg={look.bg}
                color="white"
                align="center"
                justify="center"
                fontWeight="800"
                fontSize="2xl"
                boxShadow="md"
              >
                {look.mark}
              </Flex>
              <Text fontWeight="800" color={text}>
                {name}
              </Text>
              <Text fontSize="xs" color={muted} textAlign="center" maxW="120px">
                {look.line}
              </Text>
            </VStack>
          );
        })}
      </HStack>

      <Heading size="md" mt={10} mb={1}>
        Dress for
      </Heading>
      <Text fontSize="sm" color={muted} mb={4}>
        Ask the closet for an occasion.
      </Text>
      <Grid templateColumns={{ base: "1fr", md: "1.15fr 2fr" }} gap={3}>
        <Box
          as="button"
          type="button"
          onClick={() => openOccasion(OCCASIONS[0].q)}
          bg={OCCASIONS[0].bg}
          color="white"
          borderRadius="2xl"
          px={5}
          py={5}
          minH={{ base: "168px", md: "276px" }}
          textAlign="left"
          display="flex"
          flexDirection="column"
          justifyContent="flex-end"
          _hover={{ transform: "translateY(-3px)", shadow: "lg" }}
          transition="transform .15s, box-shadow .15s"
        >
          <Icon as={OCCASIONS[0].icon} boxSize={8} />
          <Text fontWeight="800" fontSize={{ base: "2xl", md: "3xl" }} mt={3} lineHeight={1}>
            {OCCASIONS[0].title}
          </Text>
          <Text fontSize="sm" opacity={0.88} mt={2}>
            {OCCASIONS[0].hint}
          </Text>
        </Box>
        <Grid templateRows={{ base: "auto", md: "132px 132px" }} gap={3}>
          <Box
            as="button"
            type="button"
            onClick={() => openOccasion(OCCASIONS[1].q)}
            bg={OCCASIONS[1].bg}
            color="white"
            borderRadius="2xl"
            px={5}
            py={4}
            minH="120px"
            textAlign="left"
            display="flex"
            flexDirection="column"
            justifyContent="flex-end"
            _hover={{ transform: "translateY(-3px)", shadow: "lg" }}
            transition="transform .15s, box-shadow .15s"
          >
            <Flex align="center" gap={2}>
              <Icon as={OCCASIONS[1].icon} boxSize={6} />
              <Text fontWeight="800" fontSize="2xl">
                {OCCASIONS[1].title}
              </Text>
            </Flex>
            <Text fontSize="sm" opacity={0.88} mt={1}>
              {OCCASIONS[1].hint}
            </Text>
          </Box>
          <Grid templateColumns={{ base: "1fr", sm: "repeat(3, 1fr)" }} gap={3}>
            {OCCASIONS.slice(2).map((row) => (
              <Box
                key={row.title}
                as="button"
                type="button"
                onClick={() => openOccasion(row.q)}
                bg={row.bg}
                color="white"
                borderRadius="2xl"
                px={4}
                py={4}
                minH="112px"
                textAlign="left"
                display="flex"
                flexDirection="column"
                justifyContent="flex-end"
                _hover={{ transform: "translateY(-3px)", shadow: "lg" }}
                transition="transform .15s, box-shadow .15s"
              >
                <Icon as={row.icon} boxSize={5} />
                <Text fontWeight="800" mt={2}>
                  {row.title}
                </Text>
                <Text fontSize="xs" opacity={0.86} mt={1}>
                  {row.hint}
                </Text>
              </Box>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default HomeDiscover;
