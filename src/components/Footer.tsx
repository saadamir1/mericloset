import { useState } from 'react';
import { Box, Text, Link, VStack, HStack, Icon, Input, Button, useToast, Flex } from '@chakra-ui/react';
import { FaInstagram, FaFacebookF, FaSnapchatGhost, FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState('');
  const toast = useToast();
  const year = new Date().getFullYear();

  // Email validation regex pattern
  const validateEmail = (email: string) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  };

  const handleSubscribe = () => {
    if (!email) {
      toast({
        title: "Please enter an email address.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } else if (!validateEmail(email)) {
      toast({
        title: "Invalid email address.",
        description: "Please enter a valid email address.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } else {
      toast({
        title: "Saved on this device",
        description: "Newsletter signup is local for now — no mail is sent yet.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Box as="footer" bg="gray.800" color="gray.100" py={5} px={2} textAlign="center" position="relative">
      <VStack spacing={4}>
        <HStack justify="center" spacing={4}>
          <Link href="/closet" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
            Closet
          </Link>
          <Link href="/wishlist" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
            Wishlist
          </Link>
          <Link href="/recommendations" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
            AI picks
          </Link>
          <Link href="/compare" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
            Compare
          </Link>
          <Link href="/privacy-policy" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
            Terms of Service
          </Link>
          <Link href="/contact-us" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
            Contact Us
          </Link>
        </HStack>

        {/* Social Media Icons */}
        <HStack justify="center" spacing={2}>
          <Link href="https://www.instagram.com/" isExternal>
            <Icon as={FaInstagram} w={6} h={6} _hover={{ color: 'white' }} />
          </Link>
          <Link href="https://www.facebook.com/" isExternal>
            <Icon as={FaFacebookF} w={6} h={6} _hover={{ color: 'white' }} />
          </Link>
          <Link href="https://www.snapchat.com/" isExternal>
            <Icon as={FaSnapchatGhost} w={6} h={6} _hover={{ color: 'white' }} />
          </Link>
          <Link href="https://www.pinterest.com/" isExternal>
            <Icon as={FaPinterestP} w={6} h={6} _hover={{ color: 'white' }} />
          </Link>
        </HStack>
      </VStack>

      {/* Quick Links and Account Section */}
      <HStack justify="center" spacing={16} mt={6}>
        <VStack spacing={1} align="flex-start" maxWidth="250px">
          <Text fontWeight="bold" color="white">Quick Links</Text>
          <Link href="/about-us" fontSize="sm" _hover={{ textDecoration: 'underline' }}>About</Link>
          <Link href="/contact-us" fontSize="sm" _hover={{ textDecoration: 'underline' }}>Contact</Link>
          <Link href="/faq" fontSize="sm" _hover={{ textDecoration: 'underline' }}>FAQ</Link>
        </VStack>

        <VStack spacing={1} align="flex-start" maxWidth="250px">
          <Text fontWeight="bold" color="white">Account</Text>
          <Link href="/profile" fontSize="sm" _hover={{ textDecoration: 'underline' }}>My Account</Link>
          <Link href="/recommendations" fontSize="sm" _hover={{ textDecoration: 'underline' }}>AI picks</Link>
          <Link href="/closet" fontSize="sm" _hover={{ textDecoration: 'underline' }}>Closet</Link>
          <Link href="/wishlist" fontSize="sm" _hover={{ textDecoration: 'underline' }}>Wishlist</Link>
        </VStack>

        {/* Newsletter Form Section */}
        <VStack spacing={2} align="flex-start">
          <Text fontWeight="bold" color="white">Newsletter</Text>
          <HStack>
            <Input
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size="sm"
              width="200px"
              borderColor="gray.500"
              color="white"
              _placeholder={{ color: 'gray.400' }}
            />
            <Button colorScheme="teal" onClick={handleSubscribe} size="sm">
              Subscribe
            </Button>
          </HStack>
        </VStack>
      </HStack>

      {/* Footer Bottom Content */}
      <Flex justify="center" align="center" direction="column" mt={12}>
        <Text fontSize="sm">
          &copy; {year} MeriCloset. All rights reserved.
        </Text>
      </Flex>
    </Box>
  );
};

export default Footer;
