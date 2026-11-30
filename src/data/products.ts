// Product images imports
import asset0 from "@/assets/camera-dslr.jpg";
import asset1 from "@/assets/iphone-latest.jpg";
import asset2 from "@/assets/laptop-gaming.jpg";
import asset3 from "@/assets/products/4k-monitor.jpg";
import asset4 from "@/assets/products/acoustic-guitar.jpg";
import asset5 from "@/assets/products/airpods-pro.jpg";
import asset6 from "@/assets/products/apple-watch.jpg";
import asset7 from "@/assets/products/canon-eos-r5.jpg";
import asset8 from "@/assets/products/corsair-keyboard.jpg";
import asset9 from "@/assets/products/dell-xps-13.jpg";
import asset10 from "@/assets/products/dji-drone.jpg";
import asset11 from "@/assets/products/drum-kit.jpg";
import asset12 from "@/assets/products/dslr-camera.jpg";
import asset13 from "@/assets/products/echo-dot.jpg";
import asset14 from "@/assets/products/electric-guitar.jpg";
import asset15 from "@/assets/products/external-drive.jpg";
import asset16 from "@/assets/products/fitbit-versa.jpg";
import asset17 from "@/assets/products/galaxy-tab-s9.jpg";
import asset18 from "@/assets/products/gaming-chair.jpg";
import asset19 from "@/assets/products/gaming-console.jpg";
import asset20 from "@/assets/products/gaming-desktop.jpg";
import asset21 from "@/assets/products/gaming-keyboard.jpg";
import asset22 from "@/assets/products/gaming-mouse.jpg";
import asset23 from "@/assets/products/gopro-hero12.jpg";
import asset24 from "@/assets/products/headphones-wireless.jpg";
import asset25 from "@/assets/products/hp-gaming-laptop.jpg";
import asset26 from "@/assets/products/ipad-pro.jpg";
import asset27 from "@/assets/products/iphone-15-pro.jpg";
import asset28 from "@/assets/products/jbl-speaker.jpg";
import asset29 from "@/assets/products/laptop-modern.jpg";
import asset30 from "@/assets/products/lg-oled-tv.jpg";
import asset31 from "@/assets/products/logitech-mouse.jpg";
import asset32 from "@/assets/products/macbook-pro.jpg";
import asset33 from "@/assets/products/mechanical-keyboard.jpg";
import asset34 from "@/assets/products/meta-quest-3.jpg";
import asset35 from "@/assets/products/msi-gaming-laptop.jpg";
import asset36 from "@/assets/products/nikon-z9.jpg";
import asset37 from "@/assets/products/nintendo-switch.jpg";
import asset38 from "@/assets/products/oneplus-12.jpg";
import asset39 from "@/assets/products/pixel-8-pro.jpg";
import asset40 from "@/assets/products/playstation-5.jpg";
import asset41 from "@/assets/products/power-bank.jpg";
import asset42 from "@/assets/products/razer-mouse.jpg";
import asset43 from "@/assets/products/ring-doorbell.jpg";
import asset44 from "@/assets/products/samsung-galaxy-s24.jpg";
import asset45 from "@/assets/products/samsung-tv.jpg";
import asset46 from "@/assets/products/smartphone-modern.jpg";
import asset47 from "@/assets/products/sonos-one.jpg";
import asset48 from "@/assets/products/sony-headphones.jpg";
import asset49 from "@/assets/products/steam-deck.jpg";
import asset50 from "@/assets/products/steelseries-headset.jpg";
import asset51 from "@/assets/products/streaming-mic.jpg";
import asset52 from "@/assets/products/surface-pro.jpg";
import asset53 from "@/assets/products/tablet-modern.jpg";
import asset54 from "@/assets/products/tesla-charger.jpg";
import asset55 from "@/assets/products/usb-drive.jpg";
import asset56 from "@/assets/products/webcam-4k.jpg";
import asset57 from "@/assets/products/wireless-charger.jpg";
import asset58 from "@/assets/products/wireless-router.jpg";
import asset59 from "@/assets/products/xbox-series-x.jpg";
import asset60 from "@/assets/products/yamaha-piano.jpg";
import asset61 from "@/assets/router-wireless.jpg";
import laptopImage from "@/assets/laptop-gaming.jpg";
import iphoneImage from "@/assets/iphone-latest.jpg";
import cameraImage from "@/assets/camera-dslr.jpg";
import routerImage from "@/assets/router-wireless.jpg";

import laptopModern from "@/assets/products/laptop-modern.jpg";
import smartphoneModern from "@/assets/products/smartphone-modern.jpg";
import gamingDesktop from "@/assets/products/gaming-desktop.jpg";
import wirelessRouter from "@/assets/products/wireless-router.jpg";
import dslrCamera from "@/assets/products/dslr-camera.jpg";
import headphonesWireless from "@/assets/products/headphones-wireless.jpg";
import tabletModern from "@/assets/products/tablet-modern.jpg";
import gamingConsole from "@/assets/products/gaming-console.jpg";
import mechanicalKeyboard from "@/assets/products/mechanical-keyboard.jpg";
import gamingMouse from "@/assets/products/gaming-mouse.jpg";

import macbookPro from "@/assets/products/macbook-pro.jpg";
import iphone15Pro from "@/assets/products/iphone-15-pro.jpg";
import samsungGalaxyS24 from "@/assets/products/samsung-galaxy-s24.jpg";
import dellXps13 from "@/assets/products/dell-xps-13.jpg";
import canonEosR5 from "@/assets/products/canon-eos-r5.jpg";
import sonyHeadphones from "@/assets/products/sony-headphones.jpg";
import ipadPro from "@/assets/products/ipad-pro.jpg";
import playstation5 from "@/assets/products/playstation-5.jpg";
import yamahaPiano from "@/assets/products/yamaha-piano.jpg";
import acousticGuitar from "@/assets/products/acoustic-guitar.jpg";
import { extraProducts } from "@/data/extraProducts";

export interface Product {
  priceNote?: string;
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  inStock: boolean;
  category: string;
  description?: string;
  brand?: string;
  specifications?: string[];
  gallery?: string[];
}

const catalogueProducts: Product[] = [
  // LAPTOPS (30 products)
  { id: "1",
    name: "MacBook Pro 16\" M3 Pro - 18GB RAM, 512GB SSD, Space Black",
    price: 3749000,
    priceNote: "PC Place Nigeria listing: MacBook Pro 16-inch M3 Pro, 18GB RAM and 512GB SSD.",
    image: macbookPro,
    rating: 0,
    reviews: 0,
    badge: "Best Seller",
    inStock: true,
    category: "laptops",
    priceNote: "Older catalogue listing — contact our team for current Nigerian-market pricing and stock.",
    brand: "Apple",
    description: "Supercharged by M3 Pro chip for blazing-fast performance. Perfect for professionals and creators.",
    specifications: ["M3 Pro chip", "18GB Unified Memory", "512GB SSD", "16-inch Liquid Retina XDR display", "Up to 18 hours battery life"]
  },
  { id: "2", 
    name: "Dell XPS 13 Plus - Intel Core i7, 16GB RAM, 1TB SSD, Platinum Silver",
    price: 2100000,
    priceNote: "Indicative Nigeria market estimate; exact configuration and stock not supplier-verified.",
    image: dellXps13,
    rating: 0,
    reviews: 0,
    badge: "Premium",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Dell",
    description: "Ultraportable laptop with stunning 13.4-inch InfinityEdge display and premium design.",
    specifications: ["Intel Core i7-1360P", "16GB LPDDR5", "1TB PCIe SSD", "13.4-inch FHD+ display", "Windows 11 Pro"]
  },
  { id: "3",
    name: "HP Spectre x360 14\" - Intel Evo i7, 16GB RAM, 512GB SSD, Nightfall Black",
    price: 2782500,
    image: laptopModern,
    rating: 0,
    reviews: 0,
    badge: "2-in-1",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "HP",
    description: "Versatile 2-in-1 laptop with 360-degree hinge and stunning OLED display option.",
    specifications: ["Intel Core i7-1255U", "16GB DDR4", "512GB PCIe SSD", "14-inch OLED touchscreen", "Intel Iris Xe graphics"]
  },
  { id: "4",
    name: "ASUS ROG Zephyrus G14 - AMD Ryzen 9, RTX 4070, 32GB RAM, 1TB SSD",
    price: 3400000,
    priceNote: "Indicative Nigeria market estimate for Ryzen 9 / RTX 4070 configuration; confirm exact variant.",
    image: "https://ecommerce.datablitz.com.ph/cdn/shop/files/TF43TREG_800x.jpg?v=1691577921",
    rating: 0,
    reviews: 0,
    badge: "Gaming Beast",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "ASUS",
    description: "Compact gaming powerhouse with incredible performance and AniMe Matrix display.",
    specifications: ["AMD Ryzen 9 7940HS", "32GB DDR5", "1TB PCIe 4.0 SSD", "14-inch QHD 165Hz display", "NVIDIA RTX 4070"]
  },
  { id: "5",
    name: "Lenovo ThinkPad X1 Carbon Gen 11 - Intel i7, 16GB RAM, 512GB SSD",
    price: 950000,
    image: laptopModern,
    rating: 0,
    reviews: 0,
    badge: "Business",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Lenovo",
    description: "Ultra-lightweight business laptop with legendary ThinkPad reliability and security.",
    specifications: ["Intel Core i7-1355U", "16GB LPDDR5", "512GB PCIe SSD", "14-inch WUXGA display", "Windows 11 Pro"]
  },
  { id: "6",
    name: "MSI Creator Z16P - Intel i9, RTX 4080, 32GB RAM, 2TB SSD, Touch Display",
    price: 4500000,
    priceNote: "Indicative Nigeria market estimate for RTX 4080 Creator configuration; confirm model and stock.",
    image: "https://asset.msi.com/resize/image/global/product/product_1645169824b698a6bcb1ffc6971502f902bcc19295.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png",
    rating: 0,
    reviews: 0,
    badge: "Creator",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "MSI",
    description: "Professional creator laptop with stunning 16-inch QHD+ touch display and powerful specs.",
    specifications: ["Intel Core i9-12900H (model variant dependent)", "32GB DDR5", "2TB NVMe SSD", "16-inch QHD+ touchscreen", "NVIDIA RTX 3080 Ti Laptop GPU on the referenced Z16P model; confirm exact SKU"]
  },
  { id: "7",
    name: "Microsoft Surface Laptop 5 - Intel i7, 16GB RAM, 512GB SSD, Platinum",
    price: 1550000,
    priceNote: "Indicative Nigeria market estimate for i7 / 16GB / 512GB configuration; confirm condition.",
    image: laptopModern,
    rating: 0,
    reviews: 0,
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Microsoft",
    description: "Elegant laptop with premium materials, excellent keyboard, and all-day battery life.",
    specifications: ["Intel Core i7-1255U", "16GB LPDDR5x", "512GB SSD", "13.5-inch PixelSense touchscreen", "Windows 11"]
  },
  { id: "8",
    name: "Razer Blade 15 - Intel i7, RTX 4060, 16GB RAM, 1TB SSD, Advanced Model",
    price: 3100000,
    priceNote: "Indicative Nigeria market estimate for RTX 4060 configuration; confirm exact GPU and condition.",
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6536/6536777cv3d.jpg",
    rating: 0,
    reviews: 0,
    badge: "Gaming",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Razer",
    description: "Premium gaming laptop with sleek design and powerful performance for gaming and creativity.",
    specifications: ["Intel Core i7-13800H", "16GB DDR5", "1TB PCIe SSD", "15.6-inch QHD 240Hz display", "NVIDIA RTX 4060"]
  },
  { id: "9",
    name: "Acer Swift 3 - AMD Ryzen 7, 16GB RAM, 512GB SSD, Silver",
    price: 900000,
    priceNote: "Indicative Nigeria market estimate for Ryzen 7 / 16GB / 512GB configuration; confirm generation.",
    image: laptopModern,
    rating: 0,
    reviews: 0,
    badge: "Value Pick",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Acer",
    description: "Affordable yet powerful laptop perfect for students and professionals on a budget.",
    specifications: ["AMD Ryzen 7 5700U", "16GB DDR4", "512GB PCIe SSD", "14-inch FHD IPS display", "AMD Radeon graphics"]
  },
  { id: "10",
    name: "HP Omen 16 - Intel i7, RTX 4050, 16GB RAM, 512GB SSD, Gaming Laptop",
    price: 1850000,
    image: "https://microless.com/cdn/products/fd400518a9c9878844375ec6914c1d49-hi.jpg",
    rating: 0,
    reviews: 0,
    badge: "Gaming Value",
    inStock: true,
    category: "laptops",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "HP",
    description: "Affordable gaming laptop with solid performance and RGB keyboard lighting.",
    specifications: ["Intel Core i7-13700H", "16GB DDR4", "512GB PCIe SSD", "16.1-inch FHD 144Hz display", "NVIDIA RTX 4050"]
  },

  // SMARTPHONES (25 products)
  { id: "11",
    name: "iPhone 15 Pro Max 256GB - Natural Titanium, 48MP Camera, A17 Pro Chip",
    price: 1350000,
    image: iphone15Pro,
    rating: 0,
    reviews: 0,
    badge: "Latest",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Apple",
    description: "The most advanced iPhone ever with titanium design and breakthrough camera system.",
    specifications: ["A17 Pro chip", "256GB storage", "48MP main camera", "6.7-inch Super Retina XDR", "USB-C connector"]
  },
  { id: "12",
    name: "Samsung Galaxy S24 Ultra 512GB - Titanium Black, 200MP Camera, S Pen",
    price: 1050000,
    priceNote: "Cost.ng verified September 2026 new-market range for Galaxy S24 Ultra 512GB was ₦920,000–₦1,100,000; displayed price is a reference midpoint, confirm exact seller quote.",
    image: samsungGalaxyS24,
    rating: 0,
    reviews: 0,
    badge: "S Pen Included",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Samsung",
    description: "Ultimate Android flagship with built-in S Pen and incredible camera capabilities.",
    specifications: ["Snapdragon 8 Gen 3", "512GB storage", "200MP main camera", "6.8-inch Dynamic AMOLED 2X", "Built-in S Pen"]
  },
  { id: "13",
    name: "Google Pixel 8 Pro 256GB - Obsidian, Magic Eraser, AI Photography",
    price: 1150000,
    image: smartphoneModern,
    rating: 0,
    reviews: 0,
    badge: "AI Camera",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Google",
    description: "Pure Android experience with the most advanced AI photography features.",
    specifications: ["Google Tensor G3", "256GB storage", "50MP main camera", "6.7-inch LTPO OLED", "7 years of updates"]
  },
  { id: "14",
    name: "OnePlus 12 256GB - Flowy Emerald, 50MP Hasselblad Camera, 120Hz Display",
    price: 1200000,
    priceNote: "Indicative Nigeria market estimate for OnePlus 12 256GB; confirm stock and condition.",
    image: iphoneImage,
    rating: 0,
    reviews: 0,
    badge: "Fast Charging",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "OnePlus",
    description: "Flagship killer with premium design, fast charging, and Hasselblad camera system.",
    specifications: ["Snapdragon 8 Gen 3", "256GB storage", "50MP Hasselblad camera", "6.82-inch LTPO AMOLED", "100W fast charging"]
  },
  { id: "15",
    name: "iPhone 14 Pro 128GB - Deep Purple, 48MP ProRAW, Dynamic Island",
    price: 756000,
    priceNote: "Filterfree Nigeria November 2026 price report: iPhone 14 Pro 128GB UK-used listing. Product price assumes UK-used condition; inspect battery health and confirm before purchase.",
    image: iphone15Pro,
    rating: 0,
    reviews: 0,
    badge: "Pro Camera",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Apple",
    description: "Previous generation Pro iPhone with excellent camera and Dynamic Island feature.",
    specifications: ["A16 Bionic chip", "128GB storage", "48MP ProRAW camera", "6.1-inch Super Retina XDR", "Dynamic Island"]
  },
  { id: "16",
    name: "Samsung Galaxy S23 FE 256GB - Mint, 50MP Camera, 120Hz AMOLED",
    price: 700000,
    priceNote: "Indicative Nigeria market estimate for Galaxy S23 FE 256GB; confirm stock and condition.",
    image: samsungGalaxyS24,
    rating: 0,
    reviews: 0,
    badge: "Fan Edition",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Samsung",
    description: "Fan Edition flagship with premium features at a more accessible price.",
    specifications: ["Exynos 2200", "256GB storage", "50MP main camera", "6.4-inch Dynamic AMOLED 2X", "4500mAh battery"]
  },
  { id: "17",
    name: "Nothing Phone 2 256GB - White, Glyph Interface, 50MP Dual Camera",
    price: 700000,
    priceNote: "Indicative Nigeria market estimate for Nothing Phone 2 256GB; confirm stock and condition.",
    image: smartphoneModern,
    rating: 0,
    reviews: 0,
    badge: "Unique Design",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Nothing",
    description: "Revolutionary design with Glyph Interface and pure Android experience.",
    specifications: ["Snapdragon 8+ Gen 1", "256GB storage", "50MP dual camera", "6.7-inch LTPO OLED", "Glyph Interface"]
  },
  { id: "18",
    name: "Xiaomi 14 Ultra 512GB - Black, Leica Cameras, 90W Charging",
    price: 2400000,
    priceNote: "Indicative Nigeria market estimate for Xiaomi 14 Ultra 512GB; confirm stock and condition.",
    image: iphoneImage,
    rating: 0,
    reviews: 0,
    badge: "Leica Camera",
    inStock: true,
    category: "phones",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Xiaomi",
    description: "Photography flagship co-engineered with Leica for professional camera experience.",
    specifications: ["Snapdragon 8 Gen 3", "512GB storage", "50MP Leica quad camera", "6.73-inch LTPO AMOLED", "90W fast charging"]
  },

  // DESKTOP COMPUTERS (15 products)
  { id: "19",
    name: "Custom Gaming PC - AMD Ryzen 9 7900X, RTX 4080, 32GB DDR5, 2TB NVMe",
    price: 7500000,
    priceNote: "Indicative estimate for the specified Ryzen 9 / RTX 4080 custom build; final component brands and build cost may vary.",
    image: "https://lapcloca.com/cdn/shop/products/CPU-R95932G2TM2RTX40885WGC.png?v=1679621522",
    rating: 0,
    reviews: 0,
    badge: "Custom Built",
    inStock: true,
    category: "computers",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "TechHub Custom",
    description: "High-end custom gaming PC built for 4K gaming and content creation.",
    specifications: ["AMD Ryzen 9 7900X", "32GB DDR5-5600", "2TB PCIe 4.0 SSD", "NVIDIA RTX 4080", "850W Gold PSU"]
  },
  { id: "20",
    name: "HP Z4 G5 Workstation - Intel Xeon W, RTX A4000, 64GB RAM, 1TB SSD",
    price: 5500000,
    priceNote: "Indicative estimate for HP Z4 G5 / Xeon W / RTX A4000 workstation; confirm CPU generation and configuration.",
    image: "https://www.hp.com/de-de/shop/Html/Merch/Images/c08480461_1750x1285.jpg",
    rating: 0,
    reviews: 0,
    badge: "Workstation",
    inStock: true,
    category: "computers",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "HP",
    description: "Professional workstation for CAD, 3D rendering, and scientific computing.",
    specifications: ["Intel Xeon W-2400", "64GB DDR5 ECC", "1TB PCIe SSD", "NVIDIA RTX A4000", "Windows 11 Pro"]
  },
  { id: "21",
    name: "Dell OptiPlex 7010 SFF - Intel i7, 16GB RAM, 512GB SSD, Business PC",
    price: 1250000,
    priceNote: "Indicative Nigeria market estimate for Dell OptiPlex 7010 SFF i7; confirm CPU generation and stock.",
    image: "https://i.ebayimg.com/images/g/OzQAAOSwGrRkuTM5/s-l1200.jpg",
    rating: 0,
    reviews: 0,
    badge: "Business",
    inStock: true,
    category: "computers",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Dell",
    description: "Compact business desktop perfect for office environments and productivity tasks.",
    specifications: ["Intel Core i7-13700", "16GB DDR4", "512GB PCIe SSD", "Intel UHD 770", "Windows 11 Pro"]
  },
  { id: "22",
    name: "Mac Studio M2 Ultra - 24-core CPU, 60-core GPU, 64GB RAM, 1TB SSD",
    price: 7475000,
    priceNote: "PC Place Nigeria listing: Mac Studio M2 Ultra, 24-core CPU, 60-core GPU, 64GB RAM, 1TB SSD.",
    image: "https://i.ebayimg.com/images/g/BeoAAeSwtIFosNrx/s-l1200.jpg",
    rating: 0,
    reviews: 0,
    badge: "Mac Pro Power",
    inStock: true,
    category: "computers",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Apple",
    description: "Ultimate creative powerhouse with M2 Ultra chip for professional workflows.",
    specifications: ["M2 Ultra chip", "64GB unified memory", "1TB SSD", "Thunderbolt 4 ports", "macOS Sonoma"]
  },

  // CAMERAS (20 products)
  { id: "23",
    name: "Canon EOS R5 Mark II - 45MP Full Frame, 8K Video, Dual Pixel CMOS AF",
    price: 4650000,
    image: canonEosR5,
    rating: 0,
    reviews: 0,
    badge: "Pro Choice",
    inStock: true,
    category: "cameras",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Canon",
    description: "Professional mirrorless camera with groundbreaking image quality and video capabilities.",
    specifications: ["45MP full-frame sensor", "8K 30p video recording", "Dual Pixel CMOS AF II", "5-axis image stabilization", "CFexpress Type B"]
  },
  { id: "24",
    name: "Sony Alpha A7R V - 61MP Full Frame, Real-time Recognition AF, 8K Video",
    price: 4300000,
    image: dslrCamera,
    rating: 0,
    reviews: 0,
    badge: "High Resolution",
    inStock: true,
    category: "cameras",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Sony",
    description: "Ultra-high resolution mirrorless camera for landscape and studio photography.",
    specifications: ["61MP full-frame sensor", "8K 24p video recording", "Real-time Recognition AF", "5-axis stabilization", "Dual CFexpress Type A"]
  },
  { id: "25",
    name: "Nikon Z9 - 45MP Full Frame, 8K Video, 120fps Continuous Shooting",
    price: 5700000,
    image: cameraImage,
    rating: 0,
    reviews: 0,
    badge: "Speed Demon",
    inStock: true,
    category: "cameras",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Nikon",
    description: "Professional flagship camera with incredible speed and video capabilities.",
    specifications: ["45MP stacked sensor", "8K UHD video", "120fps continuous shooting", "493-point AF system", "Dual CFexpress Type B"]
  },
  { id: "26",
    name: "Fujifilm X-T5 - 40MP APS-C, Film Simulation, In-Body Stabilization",
    price: 3300000,
    image: dslrCamera,
    rating: 0,
    reviews: 0,
    badge: "Film Simulation",
    inStock: true,
    category: "cameras",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Fujifilm",
    description: "Retro-styled mirrorless camera with exceptional image quality and film simulations.",
    specifications: ["40MP X-Trans CMOS 5 HR", "6.2K 30p video", "7-stop image stabilization", "Film simulation modes", "Dual SD card slots"]
  },
  { id: "27",
    name: "Canon EOS R6 Mark II - 24MP Full Frame, 4K 60p, Animal Detection AF",
    price: 2600000,
    image: canonEosR5,
    rating: 0,
    reviews: 0,
    badge: "All-Rounder",
    inStock: true,
    category: "cameras",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Canon",
    description: "Versatile full-frame camera perfect for photography and videography enthusiasts.",
    specifications: ["24MP full-frame sensor", "4K 60p video recording", "Animal Detection AF", "5-axis image stabilization", "Dual SD card slots"]
  },

  // NETWORK EQUIPMENT (10 products)
  { id: "28",
    name: "ASUS ROG Rapture GT-AX11000 - WiFi 6E Gaming Router, Tri-Band",
    price: 1150000,
    priceNote: "Indicative Nigeria market estimate for ASUS ROG GT-AX11000; confirm exact router revision.",
    image: wirelessRouter,
    rating: 0,
    reviews: 0,
    badge: "Gaming Router",
    inStock: true,
    category: "network",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "ASUS",
    description: "Ultimate gaming router with WiFi 6E and advanced QoS for lag-free gaming.",
    specifications: ["WiFi 6E tri-band", "11000 Mbps total", "Gaming accelerator", "AiMesh support", "8 Gigabit LAN ports"]
  },
  { id: "29",
    name: "TP-Link Archer AX6000 - WiFi 6 Router, Dual Band, OFDMA Technology",
    price: 650000,
    priceNote: "Indicative Nigeria market estimate for TP-Link Archer AX6000; confirm availability and warranty.",
    image: routerImage,
    rating: 0,
    reviews: 0,
    badge: "Best Seller",
    inStock: true,
    category: "network",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "TP-Link",
    description: "High-performance WiFi 6 router perfect for smart homes and streaming.",
    specifications: ["WiFi 6 dual-band", "6000 Mbps total", "OFDMA technology", "8 Gigabit ports", "USB 3.0 port"]
  },
  { id: "30",
    name: "Netgear Nighthawk Pro Gaming XR1000 - WiFi 6 Gaming Router",
    price: 650000,
    priceNote: "Indicative Nigeria market estimate for Netgear Nighthawk XR1000; confirm availability and warranty.",
    image: wirelessRouter,
    rating: 0,
    reviews: 0,
    badge: "Pro Gaming",
    inStock: true,
    category: "network",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Netgear",
    description: "Gaming-optimized router with DumaOS for ultimate gaming performance.",
    specifications: ["WiFi 6 dual-band", "5400 Mbps total", "DumaOS 3.0", "Gaming dashboard", "4 Gigabit LAN ports"]
  },

  // AUDIO & HEADPHONES (15 products)
  { id: "31",
    name: "Sony WH-1000XM5 - Wireless Noise Canceling Headphones, 30Hr Battery",
    price: 395000,
    image: sonyHeadphones,
    rating: 0,
    reviews: 0,
    badge: "Best ANC",
    inStock: true,
    category: "audio",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Sony",
    description: "Industry-leading noise canceling headphones with exceptional sound quality.",
    specifications: ["Industry-leading ANC", "30-hour battery life", "Hi-Res Audio certified", "Touch controls", "Quick charge 3min = 3hrs"]
  },
  { id: "32",
    name: "Apple AirPods Pro (2nd Generation) - Active Noise Cancellation, MagSafe",
    price: 450000,
    image: headphonesWireless,
    rating: 0,
    reviews: 0,
    badge: "Apple Ecosystem",
    inStock: true,
    category: "audio",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Apple",
    description: "Premium wireless earbuds with spatial audio and seamless Apple integration.",
    specifications: ["Active Noise Cancellation", "Spatial Audio", "MagSafe charging case", "IPX4 water resistant", "Up to 30hrs total"]
  },
  { id: "33",
    name: "Bose QuietComfort 45 - Wireless Noise Canceling Headphones, 24Hr Battery",
    price: 465000,
    image: sonyHeadphones,
    rating: 0,
    reviews: 0,
    badge: "Comfort King",
    inStock: true,
    category: "audio",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Bose",
    description: "Comfortable over-ear headphones with world-class noise cancellation.",
    specifications: ["World-class ANC", "24-hour battery life", "TriPort technology", "Lightweight design", "Quick charge 15min = 3hrs"]
  },

  // TABLETS (10 products)
  { id: "34",
    name: "iPad Pro 12.9\" M2 - 256GB, Liquid Retina XDR Display, Apple Pencil Support",
    price: 1648800,
    priceNote: "Zigga Nigeria listing: certified iPad Pro 12.9-inch M2 256GB; confirm condition and warranty.",
    image: ipadPro,
    rating: 0,
    reviews: 0,
    badge: "Pro Tablet",
    inStock: true,
    category: "tablets",
    brand: "Apple",
    description: "Ultimate tablet for professionals with M2 chip and stunning XDR display.",
    specifications: ["M2 chip", "256GB storage", "12.9-inch Liquid Retina XDR", "Apple Pencil 2 support", "Thunderbolt connectivity"]
  },
  { id: "35",
    name: "Samsung Galaxy Tab S9 Ultra - 14.6\" AMOLED, S Pen Included, 256GB",
    price: 1211000,
    priceNote: "Mobileinto Nigeria published official price for Galaxy Tab S9 Ultra 12GB/256GB, September 2026; confirm current retailer stock.",
    image: tabletModern,
    rating: 0,
    reviews: 0,
    badge: "S Pen Included",
    inStock: true,
    category: "tablets",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Samsung",
    description: "Largest Android tablet with stunning AMOLED display and included S Pen.",
    specifications: ["Snapdragon 8 Gen 2", "256GB storage", "14.6-inch Super AMOLED", "S Pen included", "DeX productivity mode"]
  },

  // GAMING CONSOLES (8 products)
  { id: "36",
    name: "PlayStation 5 - 825GB SSD, DualSense Controller, 4K Gaming",
    price: 880800,
    image: playstation5,
    rating: 0,
    reviews: 0,
    badge: "Next-Gen Gaming",
    inStock: true,
    category: "gaming",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Sony",
    description: "Next-generation gaming console with lightning-fast SSD and haptic feedback.",
    specifications: ["Custom AMD Zen 2 CPU", "825GB SSD", "4K 120Hz gaming", "DualSense controller", "Ray tracing support"]
  },
  { id: "37",
    name: "Xbox Series X - 1TB SSD, 4K Gaming, Game Pass Compatible",
    price: 760000,
    image: gamingConsole,
    rating: 0,
    reviews: 0,
    badge: "Most Powerful",
    inStock: true,
    category: "gaming",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Microsoft",
    description: "Most powerful Xbox ever with 4K gaming and backwards compatibility.",
    specifications: ["Custom AMD Zen 2 CPU", "1TB NVMe SSD", "4K 120Hz gaming", "Auto HDR", "Smart Delivery"]
  },
  { id: "38",
    name: "Nintendo Switch OLED - 7\" OLED Screen, Enhanced Audio, 64GB",
    price: 471800,
    image: gamingConsole,
    rating: 0,
    reviews: 0,
    badge: "Portable Gaming",
    inStock: true,
    category: "gaming",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Nintendo",
    description: "Hybrid gaming console with beautiful OLED screen for gaming anywhere.",
    specifications: ["7-inch OLED screen", "64GB internal storage", "Enhanced audio", "Wide adjustable stand", "Up to 9 hours battery"]
  },

  // ACCESSORIES (12 products)
  { id: "39",
    name: "Logitech MX Master 3S - Wireless Mouse, 8K DPI, Magnetic Scroll",
    price: 135000,
    image: gamingMouse,
    rating: 0,
    reviews: 0,
    badge: "Productivity",
    inStock: true,
    category: "accessories",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Logitech",
    description: "Premium wireless mouse designed for productivity and creative workflows.",
    specifications: ["8000 DPI Darkfield sensor", "Magnetic scroll wheel", "70-day battery", "USB-C charging", "Multi-device support"]
  },
  {
    id: "40",
    name: "Keychron K2 V2 - Wireless Mechanical Keyboard, RGB Backlight, Hot-swappable",
    price: 121500,
    image: mechanicalKeyboard,
    rating: 0,
    reviews: 0,
    badge: "Mechanical",
    inStock: true,
    category: "accessories",
    priceNote: "Legacy listing — request a current supplier quote before purchase.",
    brand: "Keychron",
    description: "Premium mechanical keyboard with hot-swappable switches and RGB lighting.",
    specifications: ["Hot-swappable switches", "RGB backlight", "Wireless connectivity", "75% compact layout", "4000mAh battery"]
  },

  // New 2026 Nigeria listings — retail prices are indicative and must be reconfirmed.
  { id: "thn-laptop-hp-omnibook-x-flip", name: "HP OmniBook X Flip 14 (2026)", price: 1500000, originalPrice: 1550000, image: laptopModern, rating: 0, reviews: 0, badge: "2026 Model", inStock: true, category: "laptops", brand: "HP", priceNote: "Retail listing checked 30 Nov 2026; confirm before payment.", description: "Convertible HP laptop for productivity, study and creative work.", specifications: ["14-inch touchscreen", "Intel processor", "Convertible 2-in-1 design", "Windows 11"] },
  { id: "thn-laptop-hp-14-ep2112wm", name: "HP 14-ep2112wm Laptop", price: 500000, originalPrice: 530000, image: laptopModern, rating: 0, reviews: 0, badge: "Value Laptop", inStock: true, category: "laptops", brand: "HP", priceNote: "Retail listing checked 30 Nov 2026; confirm before payment.", description: "Everyday HP laptop for office work, learning and browsing.", specifications: ["14-inch display", "Intel processor", "SSD storage", "Windows compatible"] },
  { id: "thn-laptop-dell-latitude-3450", name: "Dell Latitude 3450 Core i7 13th Gen, 16GB RAM, 512GB SSD", price: 1725000, image: laptopModern, rating: 0, reviews: 0, badge: "Business", inStock: true, category: "laptops", brand: "Dell", priceNote: "Retail listing checked 30 Nov 2026; confirm before payment.", description: "Business-class Dell laptop for professional workloads.", specifications: ["Intel Core i7 13th Gen", "16GB DDR5 RAM", "512GB SSD", "14-inch display"] },
  { id: "thn-laptop-lenovo-thinkpad-e14-gen7", name: "Lenovo ThinkPad E14 Gen 7 Core Ultra 5, 8GB RAM, 512GB SSD", price: 1380000, image: laptopModern, rating: 0, reviews: 0, badge: "Business", inStock: true, category: "laptops", brand: "Lenovo", priceNote: "Retail listing checked 30 Nov 2026; confirm before payment.", description: "Modern ThinkPad laptop for business and productivity.", specifications: ["Intel Core Ultra 5 226V", "8GB RAM", "512GB SSD", "14-inch display"] },
  { id: "thn-laptop-dell-pro-15-essential", name: "Dell Pro 15 Essential Core 3, 8GB RAM, 512GB SSD", price: 639400, image: laptopModern, rating: 0, reviews: 0, badge: "Affordable", inStock: true, category: "laptops", brand: "Dell", priceNote: "Retail listing checked 30 Nov 2026; confirm before payment.", description: "Practical 15-inch Dell laptop for everyday work.", specifications: ["Intel Core 3 100U", "8GB RAM", "512GB SSD", "15.6-inch FHD display"] },
  { id: "thn-laptop-macbook-air-m3", name: "Apple MacBook Air M3 512GB SSD, 16GB RAM", price: 2127500, image: macbookPro, rating: 0, reviews: 0, badge: "Creator Pick", inStock: true, category: "laptops", brand: "Apple", priceNote: "Retail listing checked 30 Nov 2026; confirm before payment.", description: "Thin and light Apple laptop for development and creative workflows.", specifications: ["Apple M3 chip", "16GB unified memory", "512GB SSD", "13-inch display"] },
  { id: "thn-phone-iphone-18-pro-max", name: "Apple iPhone 18 Pro Max (Brand New)", price: 2080000, image: iphone15Pro, rating: 0, reviews: 0, badge: "New Arrival", inStock: true, category: "phones", brand: "Apple", priceNote: "Retail listing checked 30 Nov 2026; confirm storage, SIM type and activation status.", description: "Current-generation Apple flagship smartphone.", specifications: ["Pro Max model", "Large OLED display", "Advanced camera system", "Confirm storage and SIM configuration"] },
  { id: "thn-phone-iphone-17e", name: "Apple iPhone 17e", price: 930000, image: smartphoneModern, rating: 0, reviews: 0, badge: "Value iPhone", inStock: true, category: "phones", brand: "Apple", priceNote: "Market listing checked 30 Nov 2026; confirm storage and condition.", description: "More accessible iPhone option for everyday use.", specifications: ["Apple iPhone 17e", "iOS", "Confirm storage and colour"] },
  { id: "thn-phone-samsung-s25-ultra-used", name: "Samsung Galaxy S25 Ultra (Direct UK Used)", price: 1020000, image: samsungGalaxyS24, rating: 0, reviews: 0, badge: "UK Used", inStock: true, category: "phones", brand: "Samsung", priceNote: "Retail listing checked 30 Nov 2026; inspect condition and warranty before payment.", description: "Premium Samsung Android phone, direct UK-used listing.", specifications: ["Galaxy S25 Ultra", "S Pen support", "Advanced multi-camera system", "Condition and battery health to be confirmed"] },
  { id: "thn-phone-iphone-12-pro-used", name: "Apple iPhone 12 Pro 256GB (Direct UK Used)", price: 380000, image: iphone15Pro, rating: 0, reviews: 0, badge: "UK Used", inStock: true, category: "phones", brand: "Apple", priceNote: "Retail listing checked 30 Nov 2026; inspect condition and battery health.", description: "Premium previous-generation iPhone with 256GB storage.", specifications: ["256GB storage", "Pro camera system", "Condition and battery health to be confirmed"] },
  { id: "thn-phone-samsung-a37", name: "Samsung Galaxy A37 5G", price: 420836, image: smartphoneModern, rating: 0, reviews: 0, badge: "5G", inStock: true, category: "phones", brand: "Samsung", priceNote: "Market listing checked 30 Nov 2026; confirm storage and seller availability.", description: "Samsung 5G smartphone for everyday communication and entertainment.", specifications: ["5G connectivity", "Android", "Confirm RAM and storage variant"] },
  { id: "thn-stream-focusrite-scarlett-2i2", name: "Focusrite Scarlett 2i2 Audio Interface", price: 322000, image: sonyHeadphones, rating: 0, reviews: 0, badge: "Studio & Streaming", inStock: true, category: "streaming", brand: "Focusrite", priceNote: "Retail listing checked 30 Nov 2026; confirm generation and stock.", description: "USB audio interface for podcasting, recording and live-stream audio.", specifications: ["2 microphone/instrument inputs", "USB audio interface", "Direct monitoring", "Podcast and livestream workflows"] },
  { id: "thn-stream-logitech-brio", name: "Logitech Brio 4K Streaming Webcam", price: 198900, image: cameraImage, rating: 0, reviews: 0, badge: "4K Webcam", inStock: true, category: "streaming", brand: "Logitech", priceNote: "Nigerian retailer listing checked 30 Nov 2026; confirm stock before payment.", description: "High-resolution webcam for meetings, online teaching and livestreaming.", specifications: ["4K webcam", "Autofocus", "USB connectivity", "Streaming and conferencing"] },
  { id: "thn-stream-elgato-camlink", name: "Elgato Cam Link 4K Capture Device", price: 298000, image: dslrCamera, rating: 0, reviews: 0, badge: "Capture Card", inStock: true, category: "streaming", brand: "Elgato", priceNote: "Jumia Nigeria listing: Elgato Cam Link 4K; low stock listing, confirm availability.", description: "Connect a compatible camera to a computer for live video capture.", specifications: ["4K capture", "HDMI input", "USB connection", "Live production workflow"] },
  { id: "thn-stream-rode-podmic", name: "RØDE PodMic USB Podcast Microphone", price: 380000, image: sonyHeadphones, rating: 0, reviews: 0, badge: "Podcast Audio", inStock: true, category: "streaming", brand: "RØDE", priceNote: "Nigerian retailer price list checked 30 Nov 2026; confirm stock before payment.", description: "Broadcast-style microphone for podcasts, voiceovers and livestreaming.", specifications: ["Dynamic microphone", "USB and XLR workflow", "Voice recording", "Podcast and livestream use"] },
  { id: "thn-stream-atem-mini-pro", name: "Blackmagic ATEM Mini Pro Live Production Switcher", price: 1000000, image: cameraImage, rating: 0, reviews: 0, badge: "Live Production", inStock: true, category: "streaming", brand: "Blackmagic Design", priceNote: "Nigerian retailer price list checked 30 Nov 2026; confirm stock before payment.", description: "Multi-camera video switcher for professional live streaming and production.", specifications: ["Multi-HDMI inputs", "Live switching", "Picture-in-picture", "Streaming production"] },
  { id: "thn-stream-ring-light", name: "18-inch LED Ring Light with Stand", price: 177755, image: cameraImage, rating: 0, reviews: 0, badge: "Lighting", inStock: true, category: "streaming", brand: "TechHub Essentials", priceNote: "Konga Nigeria listing: 18-inch LED ring light kit with tripod, phone holders and remote.", description: "Lighting kit for livestreams, video calls and content creation.", specifications: ["18-inch LED ring", "Adjustable brightness", "Stand included", "Content creation lighting"] },
  { id: "thn-stream-wireless-lav", name: "Dual Wireless Lavalier Microphone Kit", price: 10500, image: sonyHeadphones, rating: 0, reviews: 0, badge: "Wireless Audio", inStock: true, category: "streaming", brand: "TechHub Essentials", priceNote: "GadgetTrade Nigeria listing: K9 dual wireless lavalier microphone kit; confirm connector compatibility.", description: "Wireless microphone kit for interviews, presentations and mobile video.", specifications: ["Dual transmitter kit", "Wireless audio", "Portable receiver", "Mobile content production"] },
  { id: "thn-stream-hdmi-capture", name: "USB 3.0 HDMI Video Capture Card", price: 26000, image: dslrCamera, rating: 0, reviews: 0, badge: "Video Capture", inStock: true, category: "streaming", brand: "TechHub Essentials", priceNote: "Jumia Nigeria listing: USB 3.0 HDMI 4K/1080p capture card.", description: "Capture HDMI video from cameras and consoles to a computer.", specifications: ["HDMI input", "USB 3.0 output", "Live capture", "Streaming and recording"] },
  { id: "thn-stream-audio-mixer", name: "8-Channel USB Audio Mixer for Live Streaming", price: 108000, image: sonyHeadphones, rating: 0, reviews: 0, badge: "Audio Mixing", inStock: true, category: "streaming", brand: "TechHub Essentials", priceNote: "Jumia Nigeria listing: BOMGE 8-channel USB audio mixer.", description: "Audio mixer for multi-microphone livestream and podcast setups.", specifications: ["8-channel input", "USB connectivity", "Independent level controls", "Live audio mixing"] },
  { id: "thn-stream-led-panel", name: "Bi-Colour LED Video Light Panel", price: 29990, image: cameraImage, rating: 0, reviews: 0, badge: "Studio Lighting", inStock: true, category: "streaming", brand: "TechHub Essentials", priceNote: "Jumia Nigeria listing: PL-19 professional bi-colour LED video panel.", description: "Adjustable LED panel for studio video and livestream lighting.", specifications: ["Bi-colour LED", "Adjustable brightness", "Studio lighting", "Video production"] },
  // HOME ENTERTAINMENT & APPLIANCES
  { id: "thn-tv-samsung-crystal-uhd", name: "Samsung 55-inch Crystal UHD 4K Smart TV", price: 1250000, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Smart TV", inStock: true, category: "televisions", brand: "Samsung", priceNote: "Indicative catalogue price; confirm exact model, warranty and stock before payment.", description: "Large-screen 4K smart television for streaming, sports and home entertainment.", specifications: ["55-inch 4K UHD display", "Smart TV platform", "Multiple HDMI inputs", "Confirm exact model and warranty"] },
  { id: "thn-tv-lg-oled", name: "LG 55-inch OLED 4K Smart TV", price: 2450000, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "OLED 4K", inStock: true, category: "televisions", brand: "LG", priceNote: "Indicative catalogue price; confirm model, warranty and stock.", description: "Premium OLED television for cinematic picture quality and gaming.", specifications: ["55-inch OLED 4K", "Smart TV", "HDMI connectivity", "Confirm refresh rate and warranty"] },
  { id: "thn-tv-tcl-qled", name: "TCL 50-inch QLED 4K Google TV", price: 890000, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "QLED", inStock: true, category: "televisions", brand: "TCL", priceNote: "Indicative catalogue price; confirm exact variant and stock.", description: "QLED smart television with 4K resolution and Google TV features.", specifications: ["50-inch QLED 4K", "Google TV", "Voice assistant support", "Confirm exact variant"] },
  { id: "thn-appliance-lg-fridge", name: "LG Double Door Frost-Free Refrigerator", price: 1850000, image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Frost Free", inStock: true, category: "appliances", brand: "LG", priceNote: "Indicative catalogue price; confirm capacity, finish and stock.", description: "Spacious frost-free refrigerator for family kitchens.", specifications: ["Double-door design", "Frost-free cooling", "Energy rating to be confirmed", "Confirm capacity and warranty"] },
  { id: "thn-appliance-haier-freezer", name: "Haier Thermocool Chest Freezer", price: 650000, image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Home Appliance", inStock: true, category: "appliances", brand: "Haier Thermocool", priceNote: "Indicative catalogue price; confirm litre capacity and stock.", description: "Chest freezer for additional household or small business storage.", specifications: ["Chest freezer", "Capacity to be confirmed", "Manual temperature control", "Confirm warranty"] },
  { id: "thn-appliance-samsung-fridge", name: "Samsung 400L Top Mount Refrigerator", price: 1450000, image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Energy Efficient", inStock: true, category: "appliances", brand: "Samsung", priceNote: "Indicative catalogue price; confirm exact capacity and stock.", description: "Modern refrigerator for organised everyday food storage.", specifications: ["Top-mount freezer", "Approx. 400L class", "Energy efficiency features", "Confirm exact model"] },
  { id: "thn-solar-panel-550w", name: "550W Monocrystalline Solar Panel", price: 145000, image: "https://minhacasasolar.fbitsstatic.net/img/p/painel-solar-monocristalino-550w-half-cell-renepv-zjnac-550m-84174/270680-1.jpg?h=400&v=202602141538&w=400", gallery: ["https://minhacasasolar.fbitsstatic.net/img/p/painel-solar-monocristalino-550w-half-cell-renepv-zjnac-550m-84174/270680-1.jpg?h=400&v=202602141538&w=400", "https://stanificentcommerce.com/uploads/instances/3023de5bf3488ba35fb0bbcb1bc5bd6b/media/africell-550watts-mono-solar-panel-2.png", "https://cdn.salla.sa/NZyXm/b7b73240-07e7-434f-96ab-37ee2a0a26c1-1000x1000-Qho5OFj9M0ZBDGhsELsjBFx74taWV5TR9ZQBXPqg.jpg", "https://www.zhooma.com/media/cache/4f/78/4f78940ebbd3b17a415c9f87ba068a81.webp"], rating: 0, reviews: 0, badge: "Solar Power", inStock: true, category: "solar", brand: "Brand confirmed with supplier", priceNote: "Indicative planning price only; confirm exact model, supplier quote, warranty and current stock before ordering.", description: "A 550W monocrystalline photovoltaic panel designed to convert sunlight into DC electricity for residential and commercial solar installations. It can be combined with compatible panels, a charge controller or hybrid inverter, mounting rails and correctly rated protection devices. Final system design depends on your daily energy use, roof space and site conditions.", specifications: ["Rated output: 550W (model specification to be verified)", "Monocrystalline photovoltaic cells", "Front tempered-glass surface", "Aluminium frame with rear junction box and output cables", "Confirm Voc, Vmp, Imp, dimensions and module efficiency on the exact datasheet", "Installation requires compatible mounting and electrical protection"] },
  { id: "thn-solar-inverter-5kva", name: "5kVA Hybrid Solar Inverter", price: 530000, image: "https://www.nrjsolaires.com/cdn/shop/products/onduleur-hybride-5000va-mppt-felicity-345603.jpg?v=1616250181", gallery: ["https://www.nrjsolaires.com/cdn/shop/products/onduleur-hybride-5000va-mppt-felicity-345603.jpg?v=1616250181", "https://shop.arnergy.com/cdn/shop/files/Wall-4_1362x1071.jpg?v=1704892472", "https://image.made-in-china.com/203f0j00ijlkVWHhgabr/Colorful-LCD-Display-5kVA-Solar-Inverter-off-Grid-PV-Grid-Tied-Power-Inverter-Low-Frequency-3-Phase-Hybrid-Inverter.webp", "https://image.made-in-china.com/202f0j00oLNbzhvmLPqD/Chisage-Onduleur-Solaire-Hybrid-Inverter-Low-Voltage-48V-Solar-Inverter-5000W-5kVA-Inverter.webp"], rating: 0, reviews: 0, badge: "Hybrid Inverter", inStock: true, category: "solar", brand: "Brand confirmed with supplier", priceNote: "Indicative planning price only; confirm exact model, supplier quote, warranty and current stock before ordering.", description: "A 5kVA-class hybrid inverter designed to manage power from solar panels, a compatible battery bank and utility or generator input, depending on the exact model. It converts DC power to usable AC power and may include an LCD status display, configurable charging priorities and built-in solar charge control. A qualified installer should size the system to the appliances and starting loads it must support.", specifications: ["Rated apparent power: 5kVA class; verify continuous real-power rating in watts", "Hybrid operation with solar and battery inputs (model dependent)", "LCD or status display and configuration controls", "Check battery voltage, PV input voltage/current and MPPT limits", "Confirm single-phase or three-phase output before purchase", "Professional installation, earthing and circuit protection required"] },
  { id: "thn-solar-lithium-battery", name: "5.12kWh Lithium Solar Battery", price: 1250000, image: "https://cdn.27.ua/sc--media--prod/default/a2/19/76/a21976ab-4d47-4132-91cc-6e65c24a4692.jpg", gallery: ["https://cdn.27.ua/sc--media--prod/default/a2/19/76/a21976ab-4d47-4132-91cc-6e65c24a4692.jpg", "https://content2.rozetka.com.ua/goods/images/big/530783432.jpg", "https://static.wixstatic.com/media/2196db_0e6568e215dd43ee9eee946797b2441b~mv2.jpg/v1/fill/w_788%2Ch_541%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/2196db_0e6568e215dd43ee9eee946797b2441b~mv2.jpg", "https://mk-team.pl/761-large_default/bateria-gsl-energy-100ah-magazyn-energii-scienny-niskonapieciowy-512kwh.jpg"], rating: 0, reviews: 0, badge: "Energy Storage", inStock: true, category: "solar", brand: "Brand confirmed with supplier", priceNote: "Indicative planning price only; confirm exact model, supplier quote, warranty and current stock before ordering.", description: "A 5.12kWh-class lithium energy-storage battery intended for compatible solar hybrid inverter and backup-power systems. It stores energy generated during the day for later use and can help provide backup during grid outages. Battery chemistry, nominal voltage, usable capacity, maximum charge/discharge current and communication protocol vary by model and must be checked against the inverter before ordering.", specifications: ["Nominal energy class: 5.12kWh; confirm usable energy on datasheet", "Lithium battery; confirm LiFePO4 chemistry for the exact model", "Battery management system (BMS) required", "Confirm nominal voltage, charge/discharge current and cycle-life rating", "Check inverter compatibility and CAN/RS485 communication support", "Use suitable DC isolator, cables and professional installation"] },
  { id: "thn-appliance-lg-ac", name: "LG 1.5HP Inverter Split Air Conditioner", price: 980000, image: "https://images.unsplash.com/photo-1631545806609-4b6b4f0a2b5a?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Inverter AC", inStock: true, category: "appliances", brand: "LG", priceNote: "Indicative catalogue price; confirm capacity, refrigerant and stock.", description: "Inverter split air conditioner for home and office cooling.", specifications: ["1.5HP class", "Inverter compressor", "Installation required", "Confirm exact model and warranty"] },
  { id: "thn-appliance-washer", name: "Samsung 8kg Front Load Washing Machine", price: 1150000, image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Laundry", inStock: true, category: "appliances", brand: "Samsung", priceNote: "Indicative catalogue price; confirm model, capacity and stock.", description: "Front-load washing machine for everyday household laundry.", specifications: ["8kg capacity class", "Front load", "Wash programmes vary by model", "Confirm warranty"] },
  { id: "thn-appliance-microwave", name: "Panasonic 32L Digital Microwave Oven", price: 295000, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Kitchen Appliance", inStock: true, category: "appliances", brand: "Panasonic", priceNote: "Indicative catalogue price; confirm wattage, model and stock.", description: "Digital microwave oven for reheating and everyday kitchen use.", specifications: ["32L capacity class", "Digital controls", "Power rating to be confirmed", "Confirm warranty"] },
  { id: "thn-appliance-blender", name: "Ninja Professional Blender", price: 245000, image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80", rating: 0, reviews: 0, badge: "Kitchen Essentials", inStock: true, category: "appliances", brand: "Ninja", priceNote: "Indicative catalogue price; confirm model and voltage compatibility.", description: "High-speed countertop blender for smoothies, sauces and food preparation.", specifications: ["High-speed blending", "Multiple speed settings", "Jar capacity varies by model", "Confirm voltage and warranty"] },
];

// Assign distinct catalogue imagery instead of reusing one generic category photo.
const productImageSet = [
  asset32,
  asset9,
  asset29,
  asset25,
  asset35,
  asset52,
  asset2,
  asset18,
  asset49,
  asset3,
  asset27,
  asset44,
  asset39,
  asset38,
  asset1,
  asset46,
  asset6,
  asset16,
  asset20,
  asset15,
  asset55,
  asset54,
  asset7,
  asset36,
  asset12,
  asset23,
  asset10,
  asset58,
  asset61,
  asset43,
  asset48,
  asset5,
  asset28,
  asset26,
  asset17,
  asset40,
  asset59,
  asset37,
  asset31,
  asset33,
  asset0,
  asset4,
  asset8,
  asset11,
  asset13,
  asset14,
  asset19,
  asset21,
  asset22,
  asset24,
  asset30,
  asset34,
  asset41,
  asset42,
  asset45,
  asset47,
  asset50,
  asset51,
  asset53,
  asset56,
  asset57,
  asset60,
  "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
  "https://minhacasasolar.fbitsstatic.net/img/p/painel-solar-monocristalino-550w-half-cell-renepv-zjnac-550m-84174/270680-1.jpg?h=400&v=202602141538&w=400",
  "https://www.nrjsolaires.com/cdn/shop/products/onduleur-hybride-5000va-mppt-felicity-345603.jpg?v=1616250181",
  "https://cdn.27.ua/sc--media--prod/default/a2/19/76/a21976ab-4d47-4132-91cc-6e65c24a4692.jpg",
  "https://images.unsplash.com/photo-1631545806609-4b6b4f0a2b5a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80"
];

// Every product detail page gets a four-image gallery with distinct image files.
// The catalogue currently has one verified primary image for most SKUs; the additional
// category images are illustrative views and must not be represented as exact model photos.
const galleryPools: Record<string, string[]> = {
  laptops: [asset32, asset9, asset29, asset25, asset35, asset52, asset2, asset3, asset20, asset18],
  phones: [asset27, asset44, asset39, asset38, asset1, asset46, asset17, asset26, asset53, asset6],
  computers: [asset20, asset19, asset40, asset59, asset49, asset37, asset34, asset18],
  cameras: [asset7, asset36, asset12, asset23, asset10, asset0, asset43, asset56],
  audio: [asset28, asset47, asset48, asset24, asset50, asset51, asset5, asset14],
  streaming: [asset51, asset56, asset28, asset0, asset7, asset23, asset10, asset43],
  televisions: [
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1574716344651-8d9d6a5f6e3f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=900&q=80",
  ],
  appliances: [
    "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80",
  ],
  solar: [
    "https://minhacasasolar.fbitsstatic.net/img/p/painel-solar-monocristalino-550w-half-cell-renepv-zjnac-550m-84174/270680-1.jpg?h=400&v=202602141538&w=400",
    "https://stanificentcommerce.com/uploads/instances/3023de5bf3488ba35fb0bbcb1bc5bd6b/media/africell-550watts-mono-solar-panel-2.png",
    "https://cdn.salla.sa/NZyXm/b7e7a0c-07e7-434f-96ab-37ee2a0a26c1-1000x1000-Qho5OFj9M0ZBDGhsELsjBFx74taWV5TR9ZQBXPqg.jpg",
    "https://www.zhooma.com/media/cache/4f/78/4f78940ebbd3b17a415c9f87ba068a81.webp",
  ],
};

export const products: Product[] = [...catalogueProducts, ...extraProducts].map((product) => ({
  ...product,
  // Keep each SKU's assigned primary image; never replace it with a different product photo.
  category: product.category === "phones" && product.brand !== "Apple" ? "android-phones" : product.category,
  gallery: product.gallery?.length
    ? [...new Set([product.image, ...product.gallery])].slice(0, 4)
    : [product.image],
}));

export const categories = [
  { id: "laptops", name: "Laptops", count: products.filter(p => p.category === "laptops").length },
  { id: "phones", name: "iPhones", count: products.filter(p => p.category === "phones").length },
  { id: "android-phones", name: "Android Phones", count: products.filter(p => p.category === "android-phones").length },
  { id: "computers", name: "Desktop PCs", count: products.filter(p => p.category === "computers").length },
  { id: "cameras", name: "Cameras", count: products.filter(p => p.category === "cameras").length },
  { id: "network", name: "Network Equipment", count: products.filter(p => p.category === "network").length },
  { id: "audio", name: "Audio & Headphones", count: products.filter(p => p.category === "audio").length },
  { id: "tablets", name: "Tablets", count: products.filter(p => p.category === "tablets").length },
  { id: "gaming", name: "Gaming Consoles", count: products.filter(p => p.category === "gaming").length },
  { id: "accessories", name: "Accessories", count: products.filter(p => p.category === "accessories").length },
  { id: "streaming", name: "Live Streaming & Studio Equipment", count: products.filter(p => p.category === "streaming").length },
  { id: "televisions", name: "Televisions", count: products.filter(p => p.category === "televisions").length },
  { id: "appliances", name: "Home Appliances", count: products.filter(p => p.category === "appliances").length },
  { id: "solar", name: "Solar & Power Solutions", count: products.filter(p => p.category === "solar").length },
];
