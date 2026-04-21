import { MenuItem } from "@/types/menu";

export const RESTAURANT_NAME = "Sweet Spoon";
export const RESTAURANT_PHONE = "+2348054033870"; // WhatsApp number with prefix
export const RESTAURANT_ADDRESS = "123 Flavor Street, Food City";

export const DEFAULT_MENU: MenuItem[] = [
  // Starters
  { id: "s1", name: "Bruschetta", description: "Toasted bread with fresh tomatoes, basil & olive oil", price: 8.5, category: "Starters", image: "" },
  { id: "s2", name: "Garlic Prawns", description: "Pan-seared prawns in garlic butter sauce", price: 12, category: "Starters", image: "" },
  { id: "s3", name: "Stuffed Mushrooms", description: "Mushrooms filled with herbed cream cheese", price: 9, category: "Starters", image: "" },
  // Main Course
  { id: "m1", name: "Grilled Salmon", description: "Atlantic salmon with lemon dill sauce & seasonal veggies", price: 22, category: "Main Course", image: "" },
  { id: "m2", name: "Chicken Parmesan", description: "Breaded chicken breast with marinara & melted mozzarella", price: 18, category: "Main Course", image: "" },
  { id: "m3", name: "Beef Tenderloin", description: "8oz tenderloin with red wine reduction & mashed potatoes", price: 28, category: "Main Course", image: "" },
  { id: "m4", name: "Veggie Risotto", description: "Creamy arborio rice with roasted vegetables & parmesan", price: 16, category: "Main Course", image: "" },
  // Drinks
  { id: "d1", name: "Fresh Lemonade", description: "House-made lemonade with mint", price: 5, category: "Drinks", image: "" },
  { id: "d2", name: "Mango Smoothie", description: "Blended fresh mango with yogurt", price: 7, category: "Drinks", image: "" },
  { id: "d3", name: "Espresso", description: "Double-shot Italian espresso", price: 4, category: "Drinks", image: "" },
  // Desserts
  { id: "de1", name: "Tiramisu", description: "Classic Italian coffee-flavored dessert", price: 10, category: "Desserts", image: "" },
  { id: "de2", name: "Chocolate Lava Cake", description: "Warm chocolate cake with molten center", price: 11, category: "Desserts", image: "" },
  { id: "de3", name: "Crème Brûlée", description: "Vanilla custard with caramelized sugar top", price: 9.5, category: "Desserts", image: "" },
];

export const CATEGORIES = ["Starters", "Main Course", "Drinks", "Desserts"] as const;
