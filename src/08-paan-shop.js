/**
 * 🍃 Paan Shop Menu - Object Transform
 *
 * Khalil Bhai ki paan shop hai jo purani Delhi mein famous hai.
 * Menu system banana hai jisme objects ko merge karna, freeze karna,
 * aur transform karna hai. Object transform ka tour!
 *
 * Methods to explore: Object.assign(), Object.freeze(),
 *   spread operator {...}, Object.entries(), Object.fromEntries()
 *
 * Functions:
 *
 *   1. createPaanOrder(basePaan, customizations)
 *      - Object.assign({}, basePaan, customizations) se NEW order object banao
 *      - Original basePaan ko mutate MAT karo!
 *      - Agar basePaan object nahi hai ya null hai, return {}
 *      - Agar customizations object nahi hai, sirf basePaan ki copy return karo
 *      - Example: createPaanOrder({type:"meetha",price:30}, {extra:"gulkand",price:50})
 *                 => {type:"meetha", price:50, extra:"gulkand"}
 *
 *   2. freezeMenu(menu)
 *      - Object.freeze() se menu ko immutable banao
 *      - Return: frozen object
 *      - Agar menu object nahi hai ya null hai, return {}
 *      - Frozen ke baad koi modification kaam nahi karegi!
 *      - Example: const frozen = freezeMenu({meetha:30}); frozen.meetha = 100; // still 30
 *
 *   3. updatePrices(menu, increase)
 *      - Object.entries() se [key, value] pairs lo
 *      - Har price mein increase add karo
 *      - Object.fromEntries() se wapas object banao
 *      - Return: NEW object (original mat badlo!)
 *      - Agar menu object nahi hai ya increase number nahi hai, return {}
 *      - Example: updatePrices({meetha:30, saada:20}, 10) => {meetha:40, saada:30}
 *
 *   4. mergeDailySpecials(regularMenu, specialsMenu)
 *      - Spread operator {...regularMenu, ...specialsMenu} se merge karo
 *      - specialsMenu ki values override karengi agar same key ho
 *      - Return: NEW merged object
 *      - Agar koi bhi object nahi hai, usse empty {} maan lo
 *      - Example: mergeDailySpecials({meetha:30}, {chocolate:60, meetha:40})
 *                 => {meetha:40, chocolate:60}
 *
 * @example
 *   createPaanOrder({type:"meetha"}, {extra:"gulkand"}) // => {type:"meetha",extra:"gulkand"}
 *   updatePrices({meetha:30, saada:20}, 10)              // => {meetha:40, saada:30}
 */
export function createPaanOrder(basePaan, customizations) {
  // Your code here
  if (typeof basePaan !== "object" || basePaan === null) return {};
  if (typeof customizations !== "object") return {...basePaan};
  return Object.assign({} , basePaan , customizations);
}

export function freezeMenu(menu) {
  // Your code here
  if (typeof menu !== "object" || menu === null) return {};
  const freezeMenu = Object.freeze(menu);
  return freezeMenu; 
}

export function updatePrices(menu, increase) {
  // Your code here
  if (typeof menu !== "object" ) return {};
  if(Array.isArray(menu)) return {};
  if (menu === null ) return {};
  if (typeof increase !== "number") return {};
  if (Number.isNaN(increase)) return {};
  if (!Number.isFinite(increase)) return {};
  const newMenu = Object.entries(menu);
  const updatedPrice = newMenu.map((singleItem) =>  {
    const priceIncrease = singleItem[1] + increase;
    const updatedArray = [singleItem[0] , priceIncrease]
    return updatedArray;
  });
  const originalMenu = Object.fromEntries(updatedPrice);
  return originalMenu;
}

export function mergeDailySpecials(regularMenu, specialsMenu) {
  let regMenu = {};
  let specMenu = {};
  if (typeof regularMenu !== "object") {
    return regMenu ;
  }
  if (typeof specialsMenu !== "object") {
    return specMenu ;
  }
  if (regularMenu === null || Array.isArray(regularMenu)) {
    regMenu = {};
  } else {
    regMenu = regularMenu;
  }
  if (specialsMenu === null || Array.isArray(specialsMenu)) {
    specMenu = {};
  } else {
    specMenu = specialsMenu;
  }
  const copy = {...regularMenu , ...specialsMenu};
  return copy;
}
