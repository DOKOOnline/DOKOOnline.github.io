import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const categories = [
  "Fashion",
  "Japanese Medicines",
  "Health Foods & Supplements",
  "Japanese Skincare",
  "Healthcare & Nursing",
  "Japanese Makeup",
  "Food & Snacks",
  "Electronics",
  "Hair Care",
  "Body Care",
  "Daily Essentials & Household Goods",
  "Baby & Maternity",
  "Drinks & Alcohol",
  "Furniture & Interior",
  "Pet Supplies",
  "Stationery & Office Supplies",
  "Hobbies & Collectibles",
  "Toys & Games"
];

const CategorySidebar = () => {
  return (
    <aside className="w-64 bg-card rounded-lg border p-4">
      <h2 className="font-bold text-lg mb-4">Categories</h2>
      <ul className="space-y-1">
        {categories.map((category) => (
          <li key={category}>
            <Link
              to={`/categories/${category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-')}`}
              className="flex items-center justify-between py-2 px-3 rounded hover:bg-secondary text-sm transition-colors group"
            >
              <span>{category}</span>
              <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default CategorySidebar;
