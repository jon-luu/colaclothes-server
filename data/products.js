// Every listing on Cola Clothes.
// category: "apparel" or "gear" - used by the Apparel and Gear pages
// featured: true for the 4 items on the home page
// description: shown in the product details modal
// img: path to the photo in public/images (served by express.static)
// starter listings - app.js copies these into MongoDB the first time the database is empty
// (MongoDB gives each one its own _id, so the numbers here aren't used)
const products = [
    // Shop All listings
    { _id: 1, name: "Patagonia Tres 3-in-1 Parka", brand: "Patagonia", price: 95, size: "Size M", condition: "Excellent", category: "apparel", featured: true, description: "Waterproof H2No shell with a zip-out down jacket, so it works as three jackets. Cuffs and zippers are clean.", img: "images/shop/patagonia-parka.jpg" },
    { _id: 2, name: "Salomon Quest 4D 3 GTX Boots", brand: "Salomon", price: 78, size: "Size 9", condition: "Excellent", category: "apparel", featured: true, description: "Gore-Tex hiking boots with ankle support for rocky trails. Soles have plenty of tread left.", img: "images/shop/salomon-boots.jpg" },
    { _id: 3, name: "Patagonia R1 Pullover", brand: "Patagonia", price: 42, size: "Size L", condition: "Good", category: "apparel", featured: true, description: "Grid fleece quarter-zip that layers under a shell or works alone on cool mornings.", img: "images/shop/patagonia-r1.jpg" },
    { _id: 4, name: "REI Co-op Half Dome 2 Plus Tent", brand: "REI Co-op", price: 150, size: "Sleeps 2", condition: "Like New", category: "gear", featured: true, description: "Two-person freestanding tent with two doors and a rainfly. All poles and stakes included.", img: "images/shop/rei-tent.jpg" },
    { _id: 5, name: "Smartwool Merino 150 Base Layer", brand: "Smartwool", price: 28, size: "Size L", condition: "Worn In", category: "apparel", featured: false, description: "Lightweight merino crew that stays warm when wet and doesn't hold smells. Some pilling at the cuffs.", img: "images/shop/smartwool-base.jpg" },
    { _id: 6, name: "Prana Stretch Zion Convertible Pants", brand: "Prana", price: 35, size: "Size 30", condition: "Very Good", category: "apparel", featured: false, description: "Stretch hiking pants that zip off into shorts. No rips, just a little fading at the knees.", img: "images/shop/prana-pants.jpg" },
    { _id: 7, name: "Osprey Atmos 65L Backpack", brand: "Osprey", price: 95, size: "65L", condition: "Excellent", category: "gear", featured: false, description: "Anti-gravity suspension pack for multi-day trips. Hip belt and frame are in great shape.", img: "images/shop/osprey-pack.jpg" },
    { _id: 8, name: "Carhartt WIP Detroit Jacket", brand: "Carhartt WIP", price: 65, size: "Size M", condition: "Good", category: "apparel", featured: false, description: "Canvas work jacket with a blanket lining. Broken in with a nicely faded collar.", img: "images/shop/carhartt-jacket.jpg" },

    // Apparel listings
    { _id: 9, name: "Flannel Shirt Jacket", brand: "Patagonia", price: 42, size: "Size L", condition: "Excellent", category: "apparel", featured: false, description: "Heavyweight organic cotton flannel, warm enough to wear as a light jacket in the fall.", img: "images/apparel/flannel-shirt.jpg" },
    { _id: 10, name: "Down Insulated Jacket", brand: "Patagonia", price: 95, size: "Size M", condition: "Very Good", category: "apparel", featured: false, description: "700-fill down puffy that packs into its own pocket. A small patch on the left sleeve.", img: "images/apparel/down-jacket.jpg" },
    { _id: 11, name: "Waterproof Hiking Boots", brand: "Salomon", price: 78, size: "Size 9", condition: "Like New", category: "apparel", featured: false, description: "Waterproof mid-height boots, worn on only a couple of day hikes.", img: "images/apparel/hiking-boots.jpg" },
    { _id: 12, name: "Fleece Half-Zip Pullover", brand: "Patagonia", price: 45, size: "Size XL", condition: "Good", category: "apparel", featured: false, description: "Midweight fleece half-zip for camp evenings and cold-weather layering.", img: "images/apparel/fleece-pullover.jpg" },
    { _id: 13, name: "Duck Canvas Chore Jacket", brand: "Carhartt", price: 75, size: "Size L", condition: "Very Good", category: "apparel", featured: false, description: "Durable duck canvas chore coat with four front pockets and a corduroy collar.", img: "images/apparel/chore-jacket.jpg" },
    { _id: 14, name: "Ripstop Cargo Hiking Pants", brand: "Prana", price: 32, size: "Size 34", condition: "Good", category: "apparel", featured: false, description: "Ripstop cargo pants with a gusseted crotch and plenty of pocket space.", img: "images/apparel/cargo-pants.jpg" },
    { _id: 15, name: "Quick-Dry Trail Tee", brand: "Smartwool", price: 26, size: "Size M", condition: "Worn In", category: "apparel", featured: false, description: "Quick-drying merino blend tee for hot summer hikes. Shows normal wear.", img: "images/apparel/trail-tee.jpg" },
    { _id: 16, name: "Down Belay Parka", brand: "The North Face", price: 135, size: "Size M", condition: "Excellent", category: "apparel", featured: false, description: "Warm down belay parka for cold days at the crag or winter camping.", img: "images/apparel/belay-parka.jpg" },

    // Gear & Equipment listings
    { _id: 17, name: "Half Dome 2 Backpacking Tent", brand: "REI Co-op", price: 140, size: "Sleeps 2", condition: "Like New", category: "gear", featured: false, description: "The classic REI two-person backpacking tent, set up only a handful of times.", img: "images/gear/tent.jpg" },
    { _id: 18, name: "Atmos 65L Backpack", brand: "Osprey", price: 110, size: "65L", condition: "Excellent", category: "gear", featured: false, description: "65-liter pack with a ventilated back panel and adjustable torso length.", img: "images/gear/backpack.jpg" },
    { _id: 19, name: "Down Sleeping Bag 20°F", brand: "Big Agnes", price: 120, size: "Regular", condition: "Very Good", category: "gear", featured: false, description: "20°F down mummy bag with a compression sack and a storage sack.", img: "images/gear/sleeping-bag.jpg" },
    { _id: 20, name: "Insulated Sleeping Pad", brand: "Therm-a-Rest", price: 85, size: "Regular", condition: "Excellent", category: "gear", featured: false, description: "Inflatable insulated pad (R-value 4.2), comfortable for three-season camping. No leaks.", img: "images/gear/sleeping-pad.jpg" },
    { _id: 21, name: "Carbon Trekking Poles", brand: "Black Diamond", price: 70, size: "Pair", condition: "Good", category: "gear", featured: false, description: "Collapsible carbon trekking poles with cork grips and flick locks.", img: "images/gear/trekking-poles.jpg" },
    { _id: 22, name: "Backpacking Camp Stove", brand: "MSR", price: 45, size: "One Size", condition: "Very Good", category: "gear", featured: false, description: "Compact canister stove that boils water fast. Includes the carry case.", img: "images/gear/camp-stove.jpg" },
    { _id: 23, name: "Climbing Harness", brand: "Petzl", price: 40, size: "Size M", condition: "Good", category: "gear", featured: false, description: "Adjustable sport climbing harness with four gear loops. Retired from a gym rack, never fallen on.", img: "images/gear/climbing-harness.jpg" },
    { _id: 24, name: "Approach Shoes", brand: "La Sportiva", price: 65, size: "Size 10", condition: "Worn In", category: "gear", featured: false, description: "Sticky-rubber approach shoes for scrambles and the hike to the crag.", img: "images/gear/approach-shoes.jpg" },
];

module.exports = products;
