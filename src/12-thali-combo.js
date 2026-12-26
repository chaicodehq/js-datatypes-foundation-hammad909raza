/**
 * 🍽️ Thali Combo Platter - Mixed Methods Capstone
 *
 * Grand Indian Thali restaurant mein combo platter system banana hai.
 * String, Number, Array, aur Object — sab methods mila ke ek complete
 * thali banao. Yeh capstone challenge hai — sab kuch combine karo!
 *
 * Data format: thali = {
 *   name: "Rajasthani Thali",
 *   items: ["dal baati", "churma", "papad"],
 *   price: 250,
 *   isVeg: true
 * }
 *
 * Functions:
 *
 *   1. createThaliDescription(thali)
 *      - Template literal, .join(", "), .toUpperCase(), .toFixed(2) use karo
 *      - Format: "{NAME} (Veg/Non-Veg) - Items: {items joined} - Rs.{price}"
 *      - name ko UPPERCASE karo, price ko 2 decimal places tak
 *      - isVeg true hai toh "Veg", false hai toh "Non-Veg"
 *      - Agar thali object nahi hai ya required fields missing hain, return ""
 *      - Required fields: name (string), items (array), price (number), isVeg (boolean)
 *      - Example: createThaliDescription({name:"Rajasthani Thali", items:["dal","churma"], price:250, isVeg:true})
 *                 => "RAJASTHANI THALI (Veg) - Items: dal, churma - Rs.250.00"
 *
 *   2. getThaliStats(thalis)
 *      - Array of thali objects ka stats nikalo
 *      - .filter() se veg/non-veg count
 *      - .reduce() se average price
 *      - Math.min/Math.max se cheapest/costliest
 *      - .map() se saare names
 *      - Return: { totalThalis, vegCount, nonVegCount, avgPrice (2 decimal string),
 *                  cheapest (number), costliest (number), names (array) }
 *      - Agar thalis array nahi hai ya empty hai, return null
 *
 *   3. searchThaliMenu(thalis, query)
 *      - .filter() + .includes() se search karo (case-insensitive)
 *      - Thali match karti hai agar name ya koi bhi item query include kare
 *      - Agar thalis array nahi hai ya query string nahi hai, return []
 *      - Example: searchThaliMenu(thalis, "dal") => thalis with "dal" in name or items
 *
 *   4. generateThaliReceipt(customerName, thalis)
 *      - Template literals + .map() + .join("\n") + .reduce() se receipt banao
 *      - Format:
 *        "THALI RECEIPT\n---\nCustomer: {NAME}\n{line items}\n---\nTotal: Rs.{total}\nItems: {count}"
 *      - Line item: "- {thali name} x Rs.{price}"
 *      - customerName UPPERCASE mein
 *      - Agar customerName string nahi hai ya thalis array nahi hai/empty hai, return ""
 *
 * @example
 *   createThaliDescription({name:"Rajasthani Thali", items:["dal"], price:250, isVeg:true})
 *   // => "RAJASTHANI THALI (Veg) - Items: dal - Rs.250.00"
 */
export function createThaliDescription(thali) {
  // Your code here
  if (typeof thali !== "object" || thali === null || Array.isArray(thali)) return "";
  if (typeof thali.name !== "string" || !Array.isArray(thali.items) || typeof thali.price !== "number" || typeof thali.isVeg !== "boolean") return "";
  let thaliVeg = thali.isVeg;
  if (thaliVeg === true) {
     thaliVeg = "Veg";
  } else {
    thaliVeg = "Non-Veg";
  }
  const newThali = `${thali.name.toUpperCase()} (${thaliVeg}) - Items: ${thali.items.join(", ")} - Rs.${thali.price.toFixed(2)}`;
  return newThali;
}


export function getThaliStats(thalis) {
  // Your code here
  if (!Array.isArray(thalis) || thalis.length === 0) return null;
  const totalThalis = thalis.length;
  const vegThalis = thalis.filter((thali) => thali.isVeg === true);
  const nonVegThalis = thalis.filter((thali) => thali.isVeg === false);
  const totalPrice = thalis.reduce((acc , curr) => acc + curr.price , 0);
  const avgPrice = totalPrice / thalis.length;
  const thaliPrice = thalis.map((thali) => thali.price);
  const cheapest = Math.min(...thaliPrice);
  const costliest = Math.max(...thaliPrice);
  const names = thalis.map((thali) => thali.name);
  return {
    totalThalis,
    vegCount : vegThalis.length,
    nonVegCount : nonVegThalis.length,
    avgPrice : avgPrice.toFixed(2),
    cheapest,
    costliest,
    names,
  };
}

export function searchThaliMenu(thalis, query) {
  // Your code here
  if (!Array.isArray(thalis)) return [];
  if (typeof query !== "string") return [];
  const searchThali = thalis.filter((thali) => {
    const nameMatch = thali.name.toLowerCase().includes(query.toLowerCase());
    const itemsMatch = thali.items.some((arrVar) => arrVar.toLowerCase().includes(query.toLowerCase()));
    if (nameMatch || itemsMatch ) return true;
  })
  return searchThali;
}

export function generateThaliReceipt(customerName, thalis) {
  // Your code here
  if (typeof customerName !== "string") return "";
  if (!Array.isArray(thalis) || thalis.length === 0) return "";
  const thaliNameAndPrice = thalis.map((thali) => {
    const thaliName = thali.name;
    const thaliPrice = thali.price;
    return `- ${thaliName} x Rs.${thaliPrice}`;
  })
  const totalPrice = thalis.reduce((acc , curr) => acc + curr.price , 0);
  const totalItems = thalis.length;
  const finalReceipt = `THALI RECEIPT\n---\nCustomer: ${customerName.toUpperCase()}\n${thaliNameAndPrice.join("\n")}\n---\nTotal: Rs.${totalPrice}\nItems: ${totalItems}`;
  return finalReceipt;
}
