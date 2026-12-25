import {
  Box,
  Heading,
  Text,
  Button,
  HStack,
  useColorModeValue,
  Tag,
  Wrap,
  WrapItem,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  useDisclosure,
  VStack,
  CheckboxGroup,
  Checkbox,
  RadioGroup,
  Radio,
  Stack,
  Input,
} from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { FormEvent, useState } from "react";
import {
  getStyleProfile,
  saveStyleProfile,
  StyleProfile,
} from "../intelligence/memory";
import useUserStore from "../userStore";

const OCCASIONS = ["Eid", "Wedding", "Office", "Casual", "Mehndi"];
const VIBES = ["Classic", "Modern", "Minimal", "Festive", "Street"];
const COLORS = ["Black", "White", "Green", "Maroon", "Beige", "Navy"];

const IntelligenceRail = () => {
  const profile = getStyleProfile();
  const { user } = useUserStore();
  const uid = user.id || user._id;
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [occasions, setOccasions] = useState<string[]>(profile?.occasions || []);
  const [vibes, setVibes] = useState<string[]>(profile?.vibes || []);
  const [colors, setColors] = useState<string[]>(profile?.colors || []);
  const [budget, setBudget] = useState<StyleProfile["budget"]>(profile?.budget || "mid");
  const cardBg = useColorModeValue("white", "gray.800");
  const railBg = useColorModeValue("blackAlpha.50", "whiteAlpha.50");
  const navigate = useNavigate();
  const [ask, setAsk] = useState("");

  const submitAsk = (e: FormEvent) => {
    e.preventDefault();
    const q = ask.trim();
    if (q) navigate(`/shop?q=${encodeURIComponent(q)}`);
  };

  const saveQuiz = () => {
    saveStyleProfile({ occasions, vibes, colors, budget });
    onClose();
  };

  return (
    <Box bg={railBg} borderRadius="2xl" p={{ base: 4, md: 6 }} mb={8}>
      <HStack justify="space-between" mb={6} flexWrap="wrap" gap={3}>
        <Box>
          <Heading size="md">Style intelligence</Heading>
          <Text fontSize="sm" color="gray.500">
            Quiz, ask, and a taste profile for the closet.
          </Text>
        </Box>
        <HStack>
          <Button size="sm" variant="outline" onClick={onOpen}>
            {profile ? "Update style quiz" : "30s style quiz"}
          </Button>
          <Button as={RouterLink} to="/outfit-builder" size="sm" variant="outline">
            Outfit builder
          </Button>
          <Button as={RouterLink} to={uid ? `/recommendations/${uid}` : "/recommendations"} size="sm" colorScheme="brand">
            Open AI picks
          </Button>
        </HStack>
      </HStack>

      <Box as="form" onSubmit={submitAsk} mb={profile ? 5 : 0}>
        <HStack>
          <Input
            value={ask}
            onChange={(e) => setAsk(e.target.value)}
            placeholder="Ask in plain words, e.g. footwear for a shaadi"
            borderRadius="full"
            bg={cardBg}
            focusBorderColor="teal.400"
          />
          <Button type="submit" size="md" colorScheme="brand">
            Ask
          </Button>
        </HStack>
      </Box>

      {profile && (
        <Wrap>
          {[...profile.occasions, ...profile.vibes, ...profile.colors, profile.budget].map((t) => (
            <WrapItem key={t}>
              <Tag borderRadius="full" colorScheme="brand">
                {t}
              </Tag>
            </WrapItem>
          ))}
        </Wrap>
      )}

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Quick style quiz</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack align="stretch" spacing={5}>
              <Box>
                <Text fontWeight="600" mb={2}>
                  Occasions
                </Text>
                <CheckboxGroup value={occasions} onChange={(v) => setOccasions(v as string[])}>
                  <Wrap>
                    {OCCASIONS.map((o) => (
                      <WrapItem key={o}>
                        <Checkbox value={o}>{o}</Checkbox>
                      </WrapItem>
                    ))}
                  </Wrap>
                </CheckboxGroup>
              </Box>
              <Box>
                <Text fontWeight="600" mb={2}>
                  Vibe
                </Text>
                <CheckboxGroup value={vibes} onChange={(v) => setVibes(v as string[])}>
                  <Wrap>
                    {VIBES.map((o) => (
                      <WrapItem key={o}>
                        <Checkbox value={o}>{o}</Checkbox>
                      </WrapItem>
                    ))}
                  </Wrap>
                </CheckboxGroup>
              </Box>
              <Box>
                <Text fontWeight="600" mb={2}>
                  Colors you reach for
                </Text>
                <CheckboxGroup value={colors} onChange={(v) => setColors(v as string[])}>
                  <Wrap>
                    {COLORS.map((o) => (
                      <WrapItem key={o}>
                        <Checkbox value={o}>{o}</Checkbox>
                      </WrapItem>
                    ))}
                  </Wrap>
                </CheckboxGroup>
              </Box>
              <Box>
                <Text fontWeight="600" mb={2}>
                  Budget lane
                </Text>
                <RadioGroup value={budget} onChange={(v) => setBudget(v as StyleProfile["budget"])}>
                  <Stack direction="row">
                    <Radio value="value">Value</Radio>
                    <Radio value="mid">Mid</Radio>
                    <Radio value="premium">Premium</Radio>
                  </Stack>
                </RadioGroup>
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button onClick={saveQuiz} colorScheme="brand">
              Save & refresh picks
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default IntelligenceRail;
