import { ReactElement, ReactNode, useState } from "react";
import {
  Box,
  Flex,
  HStack,
  IconButton,
  Input,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import PieceImage from "./PieceImage";

type Props = {
  to?: string;
  image?: string | null;
  title: string;
  brand?: string;
  price?: number;
  occasion?: string;
  colors?: string[];
  category?: string;
  note?: string;
  noteValue?: string;
  onNoteChange?: (value: string) => void;
  onNoteSave?: () => void;
  noteSaving?: boolean;
  actions?: ReactNode;
};

const SavedLookCard = ({
  to,
  image,
  title,
  brand,
  price,
  occasion,
  colors,
  category,
  note,
  noteValue,
  onNoteChange,
  onNoteSave,
  noteSaving,
  actions,
}: Props) => {
  const cardBg = useColorModeValue("white", "gray.800");
  const muted = useColorModeValue("gray.500", "gray.400");
  const line = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const [editing, setEditing] = useState(false);
  const canNote = Boolean(onNoteChange);

  return (
    <Box
      role="group"
      bg={cardBg}
      borderWidth="1px"
      borderColor={line}
      borderRadius="2xl"
      overflow="hidden"
      transition="transform .18s ease, box-shadow .18s ease"
      _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
    >
      <Box position="relative" bg="#f4f0ea" sx={{ aspectRatio: "3 / 4" }}>
        {to ? (
          <Box as={RouterLink} to={to} display="block" h="100%">
            <PieceImage
              src={image}
              alt={title}
              title={title}
              category={category}
              colors={colors}
              h="100%"
              objectFit="cover"
            />
          </Box>
        ) : (
          <Box display="block" h="100%">
            <PieceImage
              src={image}
              alt={title}
              title={title}
              category={category}
              colors={colors}
              h="100%"
              objectFit="cover"
            />
          </Box>
        )}
      </Box>
      <Box px={3.5} py={3}>
        <Flex justify="space-between" gap={2} mb={1}>
          <Text fontSize="xs" letterSpacing="0.08em" textTransform="uppercase" color={muted} noOfLines={1}>
            {brand || "Brand"}
          </Text>
          {occasion && (
            <Text fontSize="xs" color={muted} noOfLines={1}>
              {occasion}
            </Text>
          )}
        </Flex>
        {to ? (
          <Text as={RouterLink} to={to} fontWeight="600" fontSize="sm" noOfLines={2} minH="2.5em">
            {title}
          </Text>
        ) : (
          <Text fontWeight="600" fontSize="sm" noOfLines={2} minH="2.5em">
            {title}
          </Text>
        )}
        {price != null && (
          <Text fontSize="sm" mt={1} color={muted}>
            Rs. {Math.floor(price)}
          </Text>
        )}
        {actions && (
          <HStack mt={3} spacing={1} wrap="wrap">
            {actions}
          </HStack>
        )}
        {canNote && (
          <Box mt={2}>
            {editing ? (
              <Input
                size="sm"
                autoFocus
                placeholder="Note, e.g. need 5 for Eid"
                value={noteValue ?? ""}
                isDisabled={noteSaving}
                onChange={(e) => onNoteChange?.(e.target.value)}
                onBlur={() => {
                  onNoteSave?.();
                  setEditing(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onNoteSave?.();
                    setEditing(false);
                  }
                }}
              />
            ) : (
              <Text
                fontSize="xs"
                color={note ? muted : "brand.600"}
                cursor="pointer"
                noOfLines={1}
                onClick={() => setEditing(true)}
              >
                {note || "Add a note"}
              </Text>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export const LookAction = ({
  label,
  icon,
  onClick,
  href,
  to,
  isDisabled,
}: {
  label: string;
  icon: ReactElement;
  onClick?: () => void;
  href?: string;
  to?: string;
  isDisabled?: boolean;
}) => {
  const shared = {
    "aria-label": label,
    title: label,
    icon,
    size: "sm" as const,
    borderRadius: "full",
    variant: "ghost" as const,
    colorScheme: "brand",
    isDisabled,
  };
  if (href) {
    return <IconButton {...shared} as="a" href={href} target="_blank" rel="noreferrer" />;
  }
  if (to) {
    return <IconButton {...shared} as={RouterLink} to={to} />;
  }
  return <IconButton {...shared} onClick={onClick} />;
};

export default SavedLookCard;
