import {
  Heading,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Box,
  Text,
  Spinner,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";
import useCategories from "../hooks/useCategories";
import useProductQueryStore from "../store";
import Category from "../entities/Category";

const CategoryList = () => {
  const { data, isLoading, isError, error } = useCategories();
  const selectedCategoryID = useProductQueryStore((s) => s.productQuery.categoryID);
  const setSelectedCategoryID = useProductQueryStore((s) => s.setCategoryID);
  const categories: Category[] = Array.isArray(data) ? data : (data as { results?: Category[] })?.results || [];

  const selectedBg = useColorModeValue("teal.100", "teal.700");
  const hoverBg = useColorModeValue("teal.50", "teal.600");
  const headingColor = useColorModeValue("black", "white");
  const containerBg = useColorModeValue("gray.50", "gray.800");

  const chooseCategory = (id?: string) => {
    setSelectedCategoryID(id || "");
  };

  const renderCategories = (rows: Category[]) => {
    return rows.map((category: Category) => {
      const hasSubcategories = Array.isArray(category.subcategories) && category.subcategories.length > 0;
      const selected = category._id === selectedCategoryID;

      if (!hasSubcategories) {
        return (
          <Button
            key={category._id}
            variant="ghost"
            justifyContent="flex-start"
            width="100%"
            mb={1}
            bg={selected ? selectedBg : "transparent"}
            color={selected ? "teal.400" : "inherit"}
            _hover={{ bg: hoverBg }}
            onClick={() => chooseCategory(selected ? "" : category._id)}
          >
            <Text fontSize="lg" fontWeight="semibold">
              {category.name}
            </Text>
          </Button>
        );
      }

      return (
        <AccordionItem key={category._id} border="none">
          <h2>
            <AccordionButton
              _expanded={{ bg: selectedBg, color: "teal.600" }}
              onClick={() => chooseCategory(category._id)}
              _hover={{ bg: hoverBg }}
            >
              <Box flex="1" textAlign="left">
                <Text fontSize="lg" fontWeight="semibold" color={selected ? "teal.500" : "inherit"}>
                  {category.name}
                </Text>
              </Box>
              <AccordionIcon />
            </AccordionButton>
          </h2>
          <AccordionPanel pb={4}>
            <Accordion allowMultiple>{renderCategories(category.subcategories)}</Accordion>
          </AccordionPanel>
        </AccordionItem>
      );
    });
  };

  if (isLoading) return <Spinner />;

  if (isError) {
    return <Text>Error: {error instanceof Error ? error.message : "Unknown error"}</Text>;
  }

  return (
    <Box padding={4} bg={containerBg} borderRadius="md">
      <Heading textAlign="left" fontSize="2xl" marginBottom={3} color={headingColor}>
        Categories
      </Heading>
      <Button
        variant="ghost"
        justifyContent="flex-start"
        width="100%"
        mb={1}
        bg={!selectedCategoryID ? selectedBg : "transparent"}
        onClick={() => chooseCategory("")}
      >
        All categories
      </Button>
      {categories.length > 0 ? (
        categories.some((category) => category.subcategories?.length) ? (
          <Accordion allowMultiple>{renderCategories(categories)}</Accordion>
        ) : (
          renderCategories(categories)
        )
      ) : (
        <Text>No categories available</Text>
      )}
    </Box>
  );
};

export default CategoryList;
