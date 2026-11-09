// Every listing on Cola Clothes.
// category: "apparel" or "gear" - used by the Apparel and Gear pages
// featured: true for the 4 items on the home page
// img: path to the photo in public/images (served by express.static)
const products = [
    // Shop All listings
    { _id: 1, name: "Patagonia Tres 3-in-1 Parka", brand: "Patagonia", price: 95, size: "Size M", condition: "Excellent", category: "apparel", featured: true, img: "images/shop/patagonia-parka.jpg" },
    { _id: 2, name: "Salomon Quest 4D 3 GTX Boots", brand: "Salomon", price: 78, size: "Size 9", condition: "Excellent", category: "apparel", featured: true, img: "images/shop/salomon-boots.jpg" },
    { _id: 3, name: "Patagonia R1 Pullover", brand: "Patagonia", price: 42, size: "Size L", condition: "Good", category: "apparel", featured: true, img: "images/shop/patagonia-r1.jpg" },
    { _id: 4, name: "REI Co-op Half Dome 2 Plus Tent", brand: "REI Co-op", price: 150, size: "Sleeps 2", condition: "Like New", category: "gear", featured: true, img: "images/shop/rei-tent.jpg" },
    { _id: 5, name: "Smartwool Merino 150 Base Layer", brand: "Smartwool", price: 28, size: "Size L", condition: "Worn In", category: "apparel", featured: false, img: "images/shop/smartwool-base.jpg" },
    { _id: 6, name: "Prana Stretch Zion Convertible Pants", brand: "Prana", price: 35, size: "Size 30", condition: "Very Good", category: "apparel", featured: false, img: "images/shop/prana-pants.jpg" },
    { _id: 7, name: "Osprey Atmos 65L Backpack", brand: "Osprey", price: 95, size: "65L", condition: "Excellent", category: "gear", featured: false, img: "images/shop/osprey-pack.jpg" },
    { _id: 8, name: "Carhartt WIP Detroit Jacket", brand: "Carhartt WIP", price: 65, size: "Size M", condition: "Good", category: "apparel", featured: false, img: "images/shop/carhartt-jacket.jpg" },

    // Apparel listings
    { _id: 9, name: "Flannel Shirt Jacket", brand: "Patagonia", price: 42, size: "Size L", condition: "Excellent", category: "apparel", featured: false, img: "images/apparel/flannel-shirt.jpg" },
    { _id: 10, name: "Down Insulated Jacket", brand: "Patagonia", price: 95, size: "Size M", condition: "Very Good", category: "apparel", featured: false, img: "images/apparel/down-jacket.jpg" },
    { _id: 11, name: "Waterproof Hiking Boots", brand: "Salomon", price: 78, size: "Size 9", condition: "Like New", category: "apparel", featured: false, img: "images/apparel/hiking-boots.jpg" },
    { _id: 12, name: "Fleece Half-Zip Pullover", brand: "Patagonia", price: 45, size: "Size XL", condition: "Good", category: "apparel", featured: false, img: "images/apparel/fleece-pullover.jpg" },
    { _id: 13, name: "Duck Canvas Chore Jacket", brand: "Carhartt", price: 75, size: "Size L", condition: "Very Good", category: "apparel", featured: false, img: "images/apparel/chore-jacket.jpg" },
    { _id: 14, name: "Ripstop Cargo Hiking Pants", brand: "Prana", price: 32, size: "Size 34", condition: "Good", category: "apparel", featured: false, img: "images/apparel/cargo-pants.jpg" },
    { _id: 15, name: "Quick-Dry Trail Tee", brand: "Smartwool", price: 26, size: "Size M", condition: "Worn In", category: "apparel", featured: false, img: "images/apparel/trail-tee.jpg" },
    { _id: 16, name: "Down Belay Parka", brand: "The North Face", price: 135, size: "Size M", condition: "Excellent", category: "apparel", featured: false, img: "images/apparel/belay-parka.jpg" },

    // Gear & Equipment listings
    { _id: 17, name: "Half Dome 2 Backpacking Tent", brand: "REI Co-op", price: 140, size: "Sleeps 2", condition: "Like New", category: "gear", featured: false, img: "images/gear/tent.jpg" },
    { _id: 18, name: "Atmos 65L Backpack", brand: "Osprey", price: 110, size: "65L", condition: "Excellent", category: "gear", featured: false, img: "images/gear/backpack.jpg" },
    { _id: 19, name: "Down Sleeping Bag 20°F", brand: "Big Agnes", price: 120, size: "Regular", condition: "Very Good", category: "gear", featured: false, img: "images/gear/sleeping-bag.jpg" },
    { _id: 20, name: "Insulated Sleeping Pad", brand: "Therm-a-Rest", price: 85, size: "Regular", condition: "Excellent", category: "gear", featured: false, img: "images/gear/sleeping-pad.jpg" },
    { _id: 21, name: "Carbon Trekking Poles", brand: "Black Diamond", price: 70, size: "Pair", condition: "Good", category: "gear", featured: false, img: "images/gear/trekking-poles.jpg" },
    { _id: 22, name: "Backpacking Camp Stove", brand: "MSR", price: 45, size: "One Size", condition: "Very Good", category: "gear", featured: false, img: "images/gear/camp-stove.jpg" },
    { _id: 23, name: "Climbing Harness", brand: "Petzl", price: 40, size: "Size M", condition: "Good", category: "gear", featured: false, img: "images/gear/climbing-harness.jpg" },
    { _id: 24, name: "Approach Shoes", brand: "La Sportiva", price: 65, size: "Size 10", condition: "Worn In", category: "gear", featured: false, img: "images/gear/approach-shoes.jpg" },
];

module.exports = products;
