const express=require("express");
const app=express();
const cors = require("cors");
app.use(cors()); // Add this before your routes

const resList = [
  {
    id: 1,
    name: "The Rustic Olive",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    cuisine: ["Italian", "Mediterranean"],
    price: "500 Rs",
    rating: 4.6,
    reviewCount: 342,
    deliveryTime: "25-35 min",
    address: "124 MG Road, Nagpur, MH",
    isOpen: true,
    featuredDish: "Truffle Mushroom Risotto",
    dishes: [
      { id: 101, name: "Truffle Mushroom Risotto", price: 420, category: "Mains", isVeg: true, description: "Creamy Arborio rice cooked with wild mushrooms, parmesan, and white truffle oil." },
      { id: 102, name: "Margherita Wood-Fired Pizza", price: 360, category: "Pizza", isVeg: true, description: "San Marzano tomato sauce, fresh buffalo mozzarella, and sweet basil." },
      { id: 103, name: "Spaghetti Aglio e Olio", price: 310, category: "Pasta", isVeg: true, description: "Al dente spaghetti tossed in extra virgin olive oil, roasted garlic, and chili flakes." },
      { id: 104, name: "Tiramisu Classico", price: 240, category: "Desserts", isVeg: true, description: "Espresso-soaked savoiardi layered with whipped mascarpone and cocoa." }
    ]
  },
  {
    id: 2,
    name: "Spice Route Bistro",
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    cuisine: ["North Indian", "Mughlai"],
    price: "400 Rs",
    rating: 3.8,
    reviewCount: 518,
    deliveryTime: "30-40 min",
    address: "45 Civil Lines, Nagpur, MH",
    isOpen: true,
    featuredDish: "Butter Chicken & Garlic Naan",
    dishes: [
      { id: 201, name: "Butter Chicken", price: 380, category: "Mains", isVeg: false, description: "Tandoori chicken simmered in a rich, velvety tomato and butter gravy." },
      { id: 202, name: "Paneer Tikka Masala", price: 320, category: "Mains", isVeg: true, description: "Char-grilled cottage cheese cubes in spiced onion-tomato masala." },
      { id: 203, name: "Garlic Butter Naan", price: 75, category: "Breads", isVeg: true, description: "Leavened tandoori flatbread topped with minced garlic and butter." },
      { id: 204, name: "Dal Makhani", price: 290, category: "Mains", isVeg: true, description: "Black lentils slow-cooked overnight with cream and aromatic spices." }
    ]
  },
  {
    id: 3,
    name: "Sakura Zen",
    img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
    cuisine: ["Japanese", "Sushi"],
    price: "350 Rs",
    rating: 4.4,
    reviewCount: 215,
    deliveryTime: "35-45 min",
    address: "88 Dharampeth Extension, Nagpur, MH",
    isOpen: !true,
    featuredDish: "Dragon Roll Platter",
    dishes: [
      { id: 301, name: "Dragon Roll Platter", price: 540, category: "Sushi", isVeg: false, description: "Tempura prawn roll topped with sliced avocado, tobiko, and unagi glaze." },
      { id: 302, name: "Spicy Salmon Maki", price: 460, category: "Sushi", isVeg: false, description: "Fresh Norwegian salmon, spicy mayo, cucumber, and toasted sesame." },
      { id: 303, name: "Vegetable Tempura Udon", price: 390, category: "Noodles", isVeg: true, description: "Thick wheat noodles in dashi broth served with crispy assorted tempura." },
      { id: 304, name: "Matcha Mochi Ice Cream", price: 220, category: "Desserts", isVeg: true, description: "Sweet pounded rice cake filled with ceremonial-grade green tea ice cream." }
    ]
  },
  {
    id: 4,
    name: "Taco Fiesta Cantina",
    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
    cuisine: ["Mexican", "Tex-Mex"],
    price: "600 Rs",
    rating: 690,
    reviewCount: 189,
    deliveryTime: "20-30 min",
    address: "19 Sadar Bazaar, Nagpur, MH",
    isOpen: true,
    featuredDish: "Loaded Carne Asada Nachos",
    dishes: [
      { id: 401, name: "Loaded Carne Asada Nachos", price: 260, category: "Starters", isVeg: false, description: "Tortilla chips piled with grilled steak, queso, pico de gallo, and guacamole." },
      { id: 402, name: "Chipotle Black Bean Tacos", price: 210, category: "Tacos", isVeg: true, description: "Three soft corn tortillas with spiced black beans, corn salsa, and cotija." },
      { id: 403, name: "Grilled Chicken Quesadilla", price: 240, category: "Mains", isVeg: false, description: "Flour tortilla stuffed with smoky chicken, cheddar-jack cheese, and jalapeños." },
      { id: 404, name: "Cinnamon Churros", price: 150, category: "Desserts", isVeg: true, description: "Crispy fried dough sticks dusted with cinnamon sugar and dark chocolate dip." }
    ]
  },
  {
    id: 5,
    name: "Le Petit Croissant",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
    cuisine: ["French", "Bakery", "Cafe"],
    price: "788 Rs",
    rating: 4.9,
    reviewCount: 410,
    deliveryTime: "15-25 min",
    address: "72 Ramdaspeth, Nagpur, MH",
    isOpen: true,
    featuredDish: "Almond Croissant & Espresso",
    dishes: [
      { id: 501, name: "Almond Croissant", price: 180, category: "Pastries", isVeg: true, description: "Flaky butter croissant filled with almond frangipane and toasted almonds." },
      { id: 502, name: "Pain au Chocolat", price: 170, category: "Pastries", isVeg: true, description: "Laminated French pastry layered with two batons of dark Belgian chocolate." },
      { id: 503, name: "Spinach & Feta Quiche", price: 250, category: "Savory", isVeg: true, description: "Buttery shortcrust tart baked with creamy egg custard, spinach, and feta." },
      { id: 504, name: "Double Shot Espresso", price: 130, category: "Beverages", isVeg: true, description: "Rich, full-bodied single-origin Arabica espresso." }
    ]
  },
  {
    id: 6,
    name: "Dragon Wok Express",
    img: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=800",
    cuisine: ["Chinese", "Asian"],
    price: "$",
    rating: 4.2,
    reviewCount: 276,
    deliveryTime: "20-30 min",
    address: "302 Wardha Road, Nagpur, MH",
    isOpen: false,
    featuredDish: "Kung Pao Chicken",
    dishes: [
      { id: 601, name: "Kung Pao Chicken", price: 270, category: "Mains", isVeg: false, description: "Wok-tossed diced chicken with roasted peanuts, bell peppers, and Sichuan chilies." },
      { id: 602, name: "Veg Hakka Noodles", price: 190, category: "Noodles", isVeg: true, description: "Stir-fried noodles with julienned carrots, cabbage, spring onions, and soy glaze." },
      { id: 603, name: "Chilli Paneer Dry", price: 230, category: "Starters", isVeg: true, description: "Crispy fried paneer tossed in spicy garlic-soy sauce with onions and capsicum." },
      { id: 604, name: "Hot & Sour Soup", price: 140, category: "Soups", isVeg: true, description: "Tangy, peppery vegetable broth with tofu, bamboo shoots, and mushrooms." }
    ]
  },
  {
    id: 7,
    name: "Coastal Catch Seafood",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
    cuisine: ["Seafood", "Coastal"],
    price: "$$$",
    rating: 4.5,
    reviewCount: 164,
    deliveryTime: "40-50 min",
    address: "11 Ambazari Lake Road, Nagpur, MH",
    isOpen: !true,
    featuredDish: "Grilled Lemon Herb Pomfret",
    dishes: [
      { id: 701, name: "Grilled Lemon Herb Pomfret", price: 520, category: "Mains", isVeg: false, description: "Whole silver pomfret marinated in garlic, herbs, and lemon butter, char-grilled." },
      { id: 702, name: "Malvani Prawn Curry", price: 460, category: "Mains", isVeg: false, description: "Tiger prawns simmered in a roasted coconut, kokum, and red chili gravy." },
      { id: 703, name: "Crispy Calamari Rings", price: 340, category: "Starters", isVeg: false, description: "Golden-fried squid rings served with house tartar and sweet chili sauce." },
      { id: 704, name: "Steamed Solkadhi & Rice", price: 210, category: "Sides", isVeg: true, description: "Fragrant steamed rice paired with chilled coconut-kokum digestive drink." }
    ]
  },
  {
    id: 8,
    name: "Saoji Heritage Kitchen",
    img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800",
    cuisine: ["Maharashtrian", "Saoji"],
    price: "$$",
    rating: 4.7,
    reviewCount: 620,
    deliveryTime: "30-40 min",
    address: "18 Central Avenue, Nagpur, MH",
    isOpen: false,
    featuredDish: "Authentic Saoji Mutton Thali",
    dishes: [
      { id: 801, name: "Authentic Saoji Mutton Thali", price: 440, category: "Thali", isVeg: false, description: "Fiery Nagpur-style spiced mutton curry served with bhakri, indrayani rice, and rassa." },
      { id: 802, name: "Saoji Patodi Rassa", price: 240, category: "Mains", isVeg: true, description: "Steamed gram flour dumplings served in signature bold black-masala curry." },
      { id: 803, name: "Zunka Bhakri", price: 180, category: "Mains", isVeg: true, description: "Spiced chickpea flour scramble paired with rustic jowar flatbread and thecha." },
      { id: 804, name: "Puran Poli", price: 130, category: "Desserts", isVeg: true, description: "Sweet flatbread stuffed with jaggery, chana dal, and cardamom, drizzled with ghee." }
    ]
  },
  {
    id: 9,
    name: "Brick & Basil Pizzeria",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    cuisine: ["Pizza", "Italian"],
    price: "$$",
    rating: 4.4,
    reviewCount: 312,
    deliveryTime: "25-35 min",
    address: "56 Shankar Nagar, Nagpur, MH",
    isOpen: true,
    featuredDish: "Pepperoni & Hot Honey Pizza",
    dishes: [
      { id: 901, name: "Pepperoni & Hot Honey Pizza", price: 450, category: "Pizza", isVeg: false, description: "Crispy pepperoni cups, mozzarella, and a drizzle of chili-infused wildflower honey." },
      { id: 902, name: "Four Cheese Bianca", price: 410, category: "Pizza", isVeg: true, description: "White pie topped with mozzarella, gorgonzola, parmesan, and smoked scamorza." },
      { id: 903, name: "Cheesy Garlic Pull-Apart Bread", price: 210, category: "Sides", isVeg: true, description: "Freshly baked sourdough loaf stuffed with herb butter and melted mozzarella." },
      { id: 904, name: "Classic Panna Cotta", price: 190, category: "Desserts", isVeg: true, description: "Vanilla bean cream pudding topped with mixed berry compote." }
    ]
  },
  {
    id: 10,
    name: "Bangkok Street Kitchen",
    img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800",
    cuisine: ["Thai", "Street Food"],
    price: "$$",
    rating: 4.5,
    reviewCount: 230,
    deliveryTime: "30-40 min",
    address: "94 Bajaj Nagar, Nagpur, MH",
    isOpen: !true,
    featuredDish: "Pad Thai Noodles",
    dishes: [
      { id: 1001, name: "Pad Thai Noodles", price: 310, category: "Noodles", isVeg: true, description: "Stir-fried rice noodles with tofu, bean sprouts, crushed peanuts, and tamarind sauce." },
      { id: 1002, name: "Thai Green Curry (Chicken)", price: 360, category: "Mains", isVeg: false, description: "Aromatic coconut milk curry with Thai basil, bamboo shoots, and jasmine rice." },
      { id: 1003, name: "Som Tam Papaya Salad", price: 220, category: "Salads", isVeg: true, description: "Shredded green papaya tossed with lime, palm sugar, cherry tomatoes, and peanuts." },
      { id: 1004, name: "Mango Sticky Rice", price: 250, category: "Desserts", isVeg: true, description: "Sweet coconut sticky rice served with ripe Alphonso mango slices." }
    ]
  },
  {
    id: 11,
    name: "Green Bowl Co.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    cuisine: ["Healthy", "Salads", "Vegan"],
    price: "$$",
    rating: 4.6,
    reviewCount: 148,
    deliveryTime: "20-30 min",
    address: "33 Laxmi Nagar, Nagpur, MH",
    isOpen: true,
    featuredDish: "Quinoa & Roasted Avocado Bowl",
    dishes: [
      { id: 1101, name: "Quinoa & Roasted Avocado Bowl", price: 320, category: "Bowls", isVeg: true, description: "Tri-color quinoa, charred avocado, edamame, cherry tomatoes, and lemon-tahini dressing." },
      { id: 1102, name: "Mediterranean Chickpea Salad", price: 270, category: "Salads", isVeg: true, description: "Crisp greens, roasted chickpeas, cucumber, olives, and herbed vinaigrette." },
      { id: 1103, name: "Smoky Tempeh Teriyaki Wrap", price: 290, category: "Wraps", isVeg: true, description: "Whole-wheat wrap filled with glazed tempeh, pickled cabbage, and avocado spread." },
      { id: 1104, name: "Cold-Pressed Green Detox", price: 160, category: "Beverages", isVeg: true, description: "Blend of kale, cucumber, green apple, ginger, and lemon." }
    ]
  },
  {
    id: 12,
    name: "Velvet Hearth Steakhouse",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
    cuisine: ["Steakhouse", "Continental"],
    price: "$$$$",
    rating: 4.8,
    reviewCount: 290,
    deliveryTime: "45-55 min",
    address: "5 Residency Road, Nagpur, MH",
    isOpen: false,
    featuredDish: "Prime Ribeye with Garlic Herb Butter",
    dishes: [
      { id: 1201, name: "Prime Ribeye with Garlic Herb Butter", price: 890, category: "Mains", isVeg: false, description: "Char-grilled prime ribeye steak served with roasted garlic mash and rosemary jus." },
      { id: 1202, name: "Pan-Seared Herb Chicken Breast", price: 540, category: "Mains", isVeg: false, description: "Free-range chicken breast with sautéed asparagus and creamy mushroom sauce." },
      { id: 1203, name: "Truffle Parmesan Fries", price: 260, category: "Sides", isVeg: true, description: "Hand-cut russet fries tossed in white truffle oil and aged parmesan." },
      { id: 1204, name: "Molten Dark Chocolate Fondant", price: 310, category: "Desserts", isVeg: true, description: "Warm chocolate cake with a liquid ganache center and vanilla bean gelato." }
    ]
  },
  {
    id: 13,
    name: "Dakshina Tiffin Room",
    img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800",
    cuisine: ["South Indian", "Udupi"],
    price: "$",
    rating: 4.7,
    reviewCount: 540,
    deliveryTime: "15-25 min",
    address: "102 Pratap Nagar, Nagpur, MH",
    isOpen: !true,
    featuredDish: "Ghee Podi Masala Dosa",
    dishes: [
      { id: 1301, name: "Ghee Podi Masala Dosa", price: 150, category: "Dosa", isVeg: true, description: "Crispy fermented crepe roasted in pure ghee, dusted with spiced gun-powder and potato masala." },
      { id: 1302, name: "Steamed Idli Vada Combo", price: 110, category: "Tiffin", isVeg: true, description: "Two fluffy rice-lentil cakes and one crispy medu vada with sambar and three chutneys." },
      { id: 1303, name: "Rava Onion Uttapam", price: 140, category: "Uttapam", isVeg: true, description: "Thick semolina pancake topped with caramelized onions, green chilies, and curry leaves." },
      { id: 1304, name: "Filter Kaapi", price: 65, category: "Beverages", isVeg: true, description: "Traditional Chikmagalur decoction coffee frothed with farm milk." }
    ]
  },
  {
    id: 14,
    name: "Smash & Stack Burgers",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    cuisine: ["American", "Burgers", "Fast Food"],
    price: "$$",
    rating: 4.4,
    reviewCount: 385,
    deliveryTime: "20-30 min",
    address: "64 Mate Square, Nagpur, MH",
    isOpen: true,
    featuredDish: "Double Truffle Smash Burger",
    dishes: [
      { id: 1401, name: "Double Truffle Smash Burger", price: 330, category: "Burgers", isVeg: false, description: "Two lacy-edged smashed patties, aged cheddar, caramelized onions, and truffle aioli." },
      { id: 1402, name: "Crispy Nashville Hot Chicken Burger", price: 290, category: "Burgers", isVeg: false, description: "Spicy buttermilk fried chicken thigh, dill pickles, and creamy slaw on brioche." },
      { id: 1403, name: "Smoky Bean & Jalapeño Burger", price: 250, category: "Burgers", isVeg: true, description: "Char-grilled black bean patty with pepper jack cheese and chipotle mayo." },
      { id: 1404, name: "Salted Caramel Milkshake", price: 190, category: "Beverages", isVeg: true, description: "Thick vanilla ice cream shake blended with house-made salted caramel." }
    ]
  },
  {
    id: 15,
    name: "Nizam's Royal Biryani",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",
    cuisine: ["Biryani", "Hyderabadi", "Kebab"],
    price: "$$",
    rating: 4.6,
    reviewCount: 492,
    deliveryTime: "30-40 min",
    address: "210 Kingsway, Nagpur, MH",
    isOpen: true,
    featuredDish: "Hyderabadi Dum Chicken Biryani",
    dishes: [
      { id: 1501, name: "Hyderabadi Dum Chicken Biryani", price: 350, category: "Biryani", isVeg: false, description: "Long-grain basmati rice layered with saffron, caramelized onions, and marinated chicken." },
      { id: 1502, name: "Subz Nizami Dum Biryani", price: 290, category: "Biryani", isVeg: true, description: "Slow-cooked aromatic vegetable and paneer biryani served with mirchi ka salan and raita." },
      { id: 1503, name: "Murgh Malai Seekh Kebab", price: 320, category: "Starters", isVeg: false, description: "Skewered minced chicken infused with cream cheese, cardamom, and white pepper." },
      { id: 1504, name: "Double Ka Meetha", price: 160, category: "Desserts", isVeg: true, description: "Traditional Hyderabadi bread pudding soaked in saffron-cardamom rabri and nuts." }
    ]
  }
];

app.get("/SastaSwiggy/getRestaurants", (req, res) => {
  console.log("Request received for restaurants");
  res.json(resList);
});



app.get("/SastaSwiggy/getRestaurants/:_id", (req, res) => {
  console.log("Hitted hui api")
  const {_id}=req.params;
  let restaurant={};
  resList.forEach(element => {
    if(element.id==_id)  restaurant=element;
  });
  res.send(restaurant);
});


app.listen(8080 , ()=>{
    console.log("Listening on port 8080");
})