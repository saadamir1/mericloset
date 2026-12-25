import { Outlet } from "react-router-dom";
import BrandSidebar from "../../components/brand-central/BrandSidebar";
import { Box, Flex } from "@chakra-ui/react";
import usePortalColors from "../../hooks/usePortalColors";

const BrandLayout = () => {
  const { pageBg, text } = usePortalColors();

  return (
    <Flex direction="row" minHeight="100vh" bg={pageBg} color={text}>
      <BrandSidebar />
      <Box
        flex="1"
        padding={5}
        marginLeft="200px"
        overflowY="auto"
        height="100vh"
        bg={pageBg}
      >
        <Outlet />
      </Box>
    </Flex>
  );
};

export default BrandLayout;