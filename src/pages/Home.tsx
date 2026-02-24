import { useState, useEffect } from "react"
import axios from "axios"
import { Box, Container, SimpleGrid, Text, Spinner, Center, Button, useScrollArea } from "@chakra-ui/react"
import { useNavigate } from "react-router-dom"

interface Country {
  cca3: string;
  name: { common: string };
  flags: { svg: string };
  capital: string[];
  population: number;
  region: string;
}

function Home() {
    const navigate = useNavigate()
    const [favorites, setFavorites] = useState<Country[]>(() => {
        const saved = localStorage.getItem("favorites")
        return saved ? JSON.parse(saved) : []
    })
    // Is check Save yet?
    const isSaved = (country: Country) => favorites.some((f) => f.cca3 === country.cca3)
    //Save & Unsave
    const handleSave = (country: Country) => {
        let updated
        if (isSaved(country)) {
            updated = favorites.filter((f) => f.cca3 !== country.cca3)
        } else {
            updated = [...favorites, country]
        }
        setFavorites(updated)
        localStorage.setItem("favorites", JSON.stringify(updated))
    }
    const [countries, setCountries] = useState<Country[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        axios
            .get("https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,cca3")
            .then((res) => {
                const sorted = res.data.sort((a: Country, b: Country) =>
                a.name.common.localeCompare(b.name.common)
            )
            setCountries(sorted)
            setLoading(false)
        })
      .catch(() => {
        setError("โหลดข้อมูลไม่สำเร็จ!")
        setLoading(false)
      })
  }, [])

  if (loading) return (
    <Center h="60vh">
      <Spinner size="xl" color="blue.500" />
    </Center>
  )

  if (error) return (
    <Center h="60vh">
      <Text color="red.500">{error}</Text>
    </Center>
  )

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="1200px">
        <Text fontSize="sm" color="gray.500" mb={6}>
          พบ {countries.length} ประเทศ
        </Text>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={6}>
          {countries.map((country) => (
            <Box key={country.cca3} bg="white" borderRadius="lg" overflow="hidden" shadow="md">
              <img
                src={country.flags.svg}
                alt={country.name.common}
                style={{ width: "100%", height: "160px", objectFit: "cover" }}
              />
              <Box p={4}>
                <Text fontWeight="bold" fontSize="lg" mb={2}>
                  {country.name.common}
                </Text>
                <Text fontSize="sm" color="gray.600">🏛️ {country.capital?.[0] || "N/A"}</Text>
                <Text fontSize="sm" color="gray.600">👥 {country.population.toLocaleString()}</Text>
                <Text fontSize="sm" color="gray.600">🌍 {country.region}</Text>

                <Button mt={4} w="full" colorScheme="blue" size="sm"
                    onClick={() => navigate(`detail/${country.cca3}`) 
                    }
                >
                    View Detail
                </Button>
                <Button mt={2} w="full" colorScheme={isSaved(country) ? "red" : "gray"} size="sm"
                    onClick={() => handleSave(country)}
                >
                    {isSaved(country) ? "❤️ Saved" : "🤍 Save"}
                </Button>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}

export default Home