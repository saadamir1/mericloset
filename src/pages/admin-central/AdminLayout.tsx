import { Outlet } from "react-router-dom";
import { Box, Flex } from "@chakra-ui/react";
import AdminSidebar from "../../components/admin-central/AdminSidebar";
import usePortalColors from "../../hooks/usePortalColors";

const AdminLayout = () => {
  const { pageBg, text } = usePortalColors();

  return (
    <Flex direction="row" minHeight="100vh" bg={pageBg} color={text}>
      <AdminSidebar />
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

export default AdminLayout;