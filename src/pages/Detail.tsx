import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import {
  Box, Container, Text, Spinner, Center,
  SimpleGrid, Button, Badge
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
function Detail() {
    const { code } = useParams()
    const navigate = useNavigate()
    const [country, setCountry] = useState<Country | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        axios
            .get(`https://restcountries.com/v3.1/alpha/${code}?fields=name,flags,capital,population,region,cca3,currencies,languages,timezones,borders,area`)
            .then((res) => {
                setCountry(res.data)
                setLoading(false)
            })
            .catch(() => {
                setError("No find the infomation this country")
                setLoading(false)
            })
    }, [code])

    
    if(loading) return(
        <Center h="60vh">
            <Spinner size="xl" color="blue.500" />
        </Center>
    )
    if(error || !country) return (
        <Center h="60vh">
            <Text color="red.500">{error}</Text>
        </Center>
    )
    
    const currencies = Object.values(country.currencies || {})
    // { THB: { name: "Thai baht", symbol: "฿" } } -> [{ THB: { name: "Thai baht", symbol: "฿" } }]
        .map(c => `${c.name} (${c.symbol})`)
        .join(",")
        // Thai bath (B), USD ($)
    
    const languages = Object.values(country.languages || {}).join(",") 

    return(
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="1000px">

        {/* ปุ่มย้อนกลับ */}
        <Button mb={6} onClick={() => navigate(-1)}>
          ← Back
        </Button>

        <Box bg="white" borderRadius="xl" overflow="hidden" shadow="md">
          {/* รูปธง */}
          <img
            src={country.flags.svg}
            alt={country.name.common}
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />

          <Box p={8}>
            {/* ชื่อประเทศ */}
            <Text fontSize="3xl" fontWeight="bold" mb={1}>
              {country.name.common}
            </Text>
            <Text fontSize="md" color="gray.500" mb={6}>
              {country.name.official}
            </Text>

            {/* ข้อมูลละเอียด */}
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
              {[
                { label: "🏛️ เมืองหลวง", value: country.capital?.[0] || "N/A" },
                { label: "🌍 ภูมิภาค", value: country.region },
                { label: "👥 ประชากร", value: country.population.toLocaleString() },
                { label: "📐 พื้นที่", value: `${country.area.toLocaleString()} km²` },
                { label: "💰 สกุลเงิน", value: currencies || "N/A" },
                { label: "🗣️ ภาษา", value: languages || "N/A" },
                { label: "⏰ Timezone", value: country.timezones?.[0] || "N/A" },
              ].map((item) => (
                <Box key={item.label} bg="gray.50" p={4} borderRadius="lg">
                  <Text fontSize="sm" color="gray.500" mb={1}>{item.label}</Text>
                  <Text fontWeight="semibold">{item.value}</Text>
                </Box>
              ))}
            </SimpleGrid>

            {/* ประเทศที่ติดกัน */}
            {country.borders && country.borders.length > 0 && (
              <Box mt={6}>
                <Text fontWeight="bold" mb={3}>🗺️ ประเทศที่ติดกัน</Text>
                <Box display="flex" flexWrap="wrap" gap={2}>
                  {country.borders.map((border) => (
                    <Badge
                      key={border}
                      px={3} py={1}
                      borderRadius="md"
                      colorScheme="blue"
                      cursor="pointer"
                      onClick={() => navigate(`/detail/${border}`)}
                    >
                      {border}
                    </Badge>
                  ))}
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
    )
}

export default Detail