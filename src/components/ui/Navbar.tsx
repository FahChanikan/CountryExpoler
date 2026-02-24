import { Box, Flex, Heading, Button, HStack} from "@chakra-ui/react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <Box bg="blue.600" px={6} py={4} shadow="md">
      <Flex maxW="1200px" mx="auto" justify="space-between" align="center">
        
        {/* Logo */}
        <Heading
          size="md"
          color="white"
          cursor="pointer"
          onClick={() => navigate("/")}
        >
          🌍 Country Explorer
        </Heading>

        {/* Menu */}
        <HStack gap={3}>
          <Button
            variant={location.pathname === "/" ? "solid" : "ghost"}
            colorScheme="whiteAlpha"
            color="white"
            onClick={() => navigate("/")}
          >
            🏠 Home
          </Button>
          <Button
            variant={location.pathname === "/favorites" ? "solid" : "ghost"}
            colorScheme="whiteAlpha"
            color="white"
            onClick={() => navigate("/favorites")}
          >
            ❤️ Favorites
          </Button>
        </HStack>

      </Flex>
    </Box>
    )
}