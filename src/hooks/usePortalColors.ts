import { useColorModeValue } from "@chakra-ui/react";

const usePortalColors = () => {
  const pageBg = useColorModeValue("gray.50", "ink.900");
  const headerBg = useColorModeValue("white", "gray.800");
  const cardBg = useColorModeValue("white", "gray.800");
  const heading = useColorModeValue("ink.800", "gray.100");
  const text = useColorModeValue("ink.800", "gray.100");
  const muted = useColorModeValue("gray.600", "gray.400");
  const theadBg = useColorModeValue("gray.100", "gray.700");
  const thColor = useColorModeValue("gray.600", "gray.200");
  const border = useColorModeValue("gray.200", "gray.700");
  const inputBg = useColorModeValue("white", "gray.800");

  return { pageBg, headerBg, cardBg, heading, text, muted, theadBg, thColor, border, inputBg };
};

export default usePortalColors;
