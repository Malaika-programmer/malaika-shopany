// js/products-db.js

// This is the single source of truth for ALL products in the store.
// Image paths are root-relative (start with '/') to work from any page.
const allProducts = [
    // General Products (IDs 1-20)
    { id: 1, name: "Apple (iPhone)", price: 100000, link: "/pages/order.html", detailsLink: "/pages/mobiles.html", image: "/assets/images/iphone.jpeg", description: "The latest iPhones with cutting-edge technology." },
    { id: 2, name: "Samsung", price: 50000, link: "/pages/order.html", detailsLink: "/pages/mobiles.html", image: "/assets/images/sumsung.jpeg", description: "Discover Samsung's versatile smartphone range." },
    { id: 3, name: "Shoes", price: 6000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/shoes.jpeg", description: "Comfortable and stylish footwear." },
    { id: 4, name: "Clothes", price: 6600, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/clothes.jpeg", description: "Trendy Kameez Shalwar for women." },
    { id: 5, name: "Ear Rings", price: 500, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/earrings.jpeg", description: "Beautiful earrings to complete your look." },
    { id: 6, name: "Payal", price: 400, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/payal.jpeg", description: "Elegant anklets for traditional and modern wear." },
    { id: 7, name: "Colors", price: 350, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/colors.jpeg", description: "Vibrant art colors for your creative projects." },
    { id: 8, name: "Eye Lashes", price: 200, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/eyelashes.jpeg", description: "Enhance your eyes with our premium eyelashes." },
    { id: 9, name: "Shirts", price: 4000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/shirts.jpeg", description: "Fashionable shirts for every wardrobe." },
    { id: 10, name: "Nails", price: 300, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/nails.jpeg", description: "Quality nail products for a perfect manicure." },
    { id: 11, name: "Watches", price: 6000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/watches.jpeg", description: "Stylish watches for men and women." },
    { id: 12, name: "Sofa", price: 30000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/sofa.jpeg", description: "Comfortable sofas for your living room." },
    { id: 13, name: "Headphones", price: 3000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/headphone.jpeg", description: "Immerse yourself in sound with these headphones." },
    { id: 14, name: "Smartwatch", price: 6000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/smartwatch.jpeg", description: "Track your fitness with advanced features." },
    { id: 15, name: "Gaming Mouse", price: 999, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/mouse.jpeg", description: "Precision and comfort for serious gamers." },
    { id: 16, name: "Speakers", price: 800, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/speaker.jpeg", description: "High-quality speakers for an immersive audio experience." },
    { id: 17, name: "Laptops", price: 90000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/laptop.jpeg", description: "Powerful laptops for work and play." },
    { id: 18, name: "Wardrobe", price: 55000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/cupboard.jpeg", description: "Spacious and durable cupboards for your storage needs." },
    { id: 19, name: "Utensils", price: 5000, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/utensils.jpeg", description: "Essential kitchen utensils for every home." },
    { id: 20, name: "Power Bank", price: 1500, link: "/pages/order.html", detailsLink: "/pages/order.html", image: "/assets/images/powerbank.jpeg", description: "Never run out of battery on the go." },

    // Mobile Phone Products (IDs 101+)
    { id: 101, name: "iPhone 15 Pro Max", price: 540000, image: "/assets/images/iiphone.png", description: "Camera: 48MP Triple + 5x Zoom, RAM/ROM: 8GB / 256GB" },
    { id: 102, name: "iPhone 15 Pro", price: 480000, image: "/assets/images/iphone.jpeg", description: "Camera: 48MP Triple, RAM/ROM: 8GB / 128GB" },
    { id: 103, name: "iPhone 15 Plus", price: 430000, image: "/assets/images/iiphone.png", description: "Camera: 48MP Dual, RAM/ROM: 6GB / 128GB" },
    { id: 104, name: "Samsung S24 Ultra", price: 500000, image: "/assets/images/sumsung.jpeg", description: "Camera: 200MP Quad + 10x Zoom, RAM/ROM: 12GB / 256GB" },
    { id: 105, name: "Samsung Z Fold5", price: 450000, image: "/assets/images/samsung_zfold5.jpg", description: "Camera: 50MP Triple + Foldable Screen, RAM/ROM: 12GB / 256GB" },
    { id: 106, name: "Samsung Galaxy A55", price: 120000, image: "/assets/images/samsung_a55.jpg", description: "Camera: 50MP Triple, RAM/ROM: 8GB / 128GB" },
    { id: 107, name: "Pixel 8", price: 190000, image: "/assets/images/huwavei.jpeg", description: "Camera: 50MP + 12MP, RAM/ROM: 8GB / 128GB" },
    { id: 108, name: "Huawei Nova 11 Pro", price: 180000, image: "/assets/images/huwavei.jpeg", description: "Camera: 50MP Dual + 60MP Front, RAM/ROM: 8GB / 256GB" },
    { id: 109, name: "Redmi Note 12 4G", price: 55000, image: "/assets/images/realme.jpeg", description: "Camera: 50MP Triple, RAM/ROM: 6GB / 128GB" }
];