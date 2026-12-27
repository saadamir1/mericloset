import { Flex, Icon, Text, useColorMode } from "@chakra-ui/react";
import { FiMoon, FiSun } from "react-icons/fi";

type PortalSidebarThemeToggleProps = {
  variant?: "brand" | "admin";
};

const PortalSidebarThemeToggle = ({
  variant = "brand",
}: PortalSidebarThemeToggleProps) => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const isAdmin = variant === "admin";

  return (
    <Flex
      as="button"
      type="button"
      width="100%"
      align="center"
      px={isAdmin ? 6 : 3}
      py={3}
      borderRadius="md"
      cursor="pointer"
      aria-label="Toggle color mode"
      onClick={toggleColorMode}
      color={isAdmin ? "gray.300" : "whiteAlpha.900"}
      _hover={{
        bg: isAdmin ? "rgba(255, 255, 255, 0.07)" : "whiteAlpha.100",
        color: "white",
      }}
    >
      <Icon as={isDark ? FiSun : FiMoon} boxSize={5} mr={3} />
      <Text fontWeight="normal">{isDark ? "Light mode" : "Dark mode"}</Text>
    </Flex>
  );
};

export default PortalSidebarThemeToggle;
