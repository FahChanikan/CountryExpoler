import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  Box, Container, SimpleGrid, Text,
  Button, Center
} from "@chakra-ui/react"

interface Country {
    cca3: string;
    name: { common: string };
    flags: { svg: string };
    capital: string[];
    population: number;
    region: string;
    currencies: { 
        [code: string]: {
            name: string;
            symbol: string;
        }

    }
    languages: {
        [code:string]: string;
    }
    timezones: string[];
    borders: string[];
    area: number;
}

function Favorites() {
  const navigate = useNavigate()

  const [favorites, setFavorites] = useState<Country[]>(() => {
    const saved = localStorage.getItem("favorites")
    return saved ? JSON.parse(saved) : []
  })

  const handleRemove = (country: Country) => {
    const updated = favorites.filter((f) => f.cca3 !== country.cca3)
    setFavorites(updated)
    localStorage.setItem("favorites", JSON.stringify(updated))
  }

  // ถ้าไม่มี favorites
  if (favorites.length === 0) return (
    <Center h="60vh" flexDirection="column" gap={4}>
      <Text fontSize="5xl">🌍</Text>
      <Text fontSize="lg" color="gray.500">
        ยังไม่มีประเทศที่บันทึกไว้
      </Text>
      <Button colorScheme="blue" onClick={() => navigate("/")}>
        กลับหน้าแรก
      </Button>
    </Center>
  )

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="1200px">
        <Text fontSize="2xl" fontWeight="bold" mb={6}>
          ❤️ Favorites ({favorites.length} ประเทศ)
        </Text>

        <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={6}>
          {favorites.map((country) => (
            <Box
              key={country.cca3}
              bg="white"
              borderRadius="lg"
              overflow="hidden"
              shadow="md"
            >
              <img
                src={country.flags.svg}
                alt={country.name.common}
                style={{ width: "100%", height: "160px", objectFit: "cover" }}
              />
              <Box p={4}>
                <Text fontWeight="bold" fontSize="lg" mb={2}>
                  {country.name.common}
                </Text>
                <Text fontSize="sm" color="gray.600">
                  🏛️ {country.capital?.[0] || "N/A"}
                </Text>
                <Text fontSize="sm" color="gray.600">
                  👥 {country.population.toLocaleString()}
                </Text>
                <Text fontSize="sm" color="gray.600">
                  🌍 {country.region}
                </Text>

                <Button
                  mt={4}
                  w="full"
                  colorScheme="blue"
                  size="sm"
                  onClick={() => navigate(`/detail/${country.cca3}`)}
                >
                  View Detail
                </Button>

                <Button
                  mt={2}
                  w="full"
                  colorScheme="red"
                  size="sm"
                  onClick={() => handleRemove(country)}
                >
                  🗑️ Remove
                </Button>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}


export default Favorites