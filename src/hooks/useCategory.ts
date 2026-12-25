import useCategories from "./useCategories";
import Category from "../entities/Category";

const useCategory = (id?: string) => {
  const { data: categories } = useCategories();
  const list: Category[] = Array.isArray(categories)
    ? categories
    : (categories as { results?: Category[] } | undefined)?.results || [];

  return list.find((category) => category.id === id || category._id === id);
};

export default useCategory;
