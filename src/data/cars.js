export const CARS_DATA = [
  {
    id: "velocity-apex-ev",
    name: "Apex Hyper GT",
    brand: "Porsche",
    category: "Electric Cars",
    bodyType: "Electric Sedan",
    subBodyType: "Sports Cars",
    price: "$185,000",
    priceNumeric: 185000,
    emiMonthly: "$2,450/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: true,
    isNewArrival: true,
    isBestDeal: false,
    rating: 4.95,
    reviewsCount: 42,
    year: 2026,
    mileage: "0 mi (Brand New)",
    transmission: "Direct-Drive 2-Speed",
    fuelType: "Pure Electric",
    engine: "Dual Permanent Magnet Motors",
    power: "1,020 HP",
    topSpeed: "205 mph",
    acceleration: "0-60 mph in 1.98s",
    batteryRange: "410 miles",
    chargingTime: "10-80% in 18 mins (350kW DC)",
    drivetrain: "Torque-Vectoring AWD",
    colorOptions: [
      { name: "Cyber Cyan", hex: "#00B8FF" },
      { name: "Stealth Black", hex: "#0F1724" },
      { name: "Frozen Platinum", hex: "#D9E3F0" },
      { name: "Obsidian Grey", hex: "#1E293B" }
    ],
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "Standard AWD", price: "$185,000", range: "410 mi", hp: "1,020 HP" },
      { name: "Track Edition", price: "$210,000", range: "385 mi", hp: "1,150 HP" },
      { name: "Carbon Performance", price: "$240,000", range: "395 mi", hp: "1,220 HP" }
    ],
    overview: "The Apex Hyper GT redefines hyper-electric luxury. Featuring dual-motor torque vectoring, carbon-composite aerodynamic chassis, and ultra-fast 800V charging, this supercar delivers instantaneous G-force performance coupled with whisper-quiet grand touring luxury.",
    specs: {
      length: "4,963 mm",
      width: "1,966 mm",
      height: "1,378 mm",
      wheelbase: "2,900 mm",
      curbWeight: "2,150 kg",
      cargoCapacity: "450 L",
      seating: "4 Seats",
      display: "16.8-inch Curved Telemetry Display + 10.9-inch Passenger Screen"
    },
    features: [
      "Active Aerodynamic Carbon Rear Wing",
      "Burmester 3D Surround Sound (21 Speakers)",
      "Augmented Reality HUD with Telemetry Mode",
      "Autonomous Level 3 Highway Pilot",
      "Adaptive Pneumatic Air Suspension with Smart Lift",
      "Electrochromic Panoramic Glass Roof with Mood Lighting"
    ]
  },
  {
    id: "mercedes-amg-eqe-suv",
    name: "EQE 53 AMG SUV Cyber",
    brand: "Mercedes",
    category: "SUV",
    bodyType: "Electric SUV",
    subBodyType: "SUV",
    price: "$138,000",
    priceNumeric: 138000,
    emiMonthly: "$1,820/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: true,
    isNewArrival: false,
    isBestDeal: true,
    rating: 4.89,
    reviewsCount: 38,
    year: 2025,
    mileage: "1,200 mi (Certified Pre-Owned)",
    transmission: "Single-Speed Automatic",
    fuelType: "Pure Electric",
    engine: "Dual AMG Spec Motors",
    power: "677 HP",
    topSpeed: "149 mph",
    acceleration: "0-60 mph in 3.4s",
    batteryRange: "310 miles",
    chargingTime: "10-80% in 31 mins",
    drivetrain: "AMG Performance 4MATIC+",
    colorOptions: [
      { name: "Hyper Blue", hex: "#00B8FF" },
      { name: "Selenite Grey", hex: "#334155" },
      { name: "Obsidian Black", hex: "#0F1724" }
    ],
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "Base AMG 4MATIC+", price: "$138,000", range: "310 mi", hp: "677 HP" },
      { name: "Dynamic Plus Package", price: "$149,000", range: "300 mi", hp: "687 HP" }
    ],
    overview: "Combining legendary Mercedes-AMG muscle with futuristic zero-emission architecture, the EQE 53 SUV features Hyperscreen dashboard, rear-axle steering, and instant linear power delivery.",
    specs: {
      length: "4,879 mm",
      width: "1,931 mm",
      height: "1,672 mm",
      wheelbase: "3,030 mm",
      curbWeight: "2,690 kg",
      cargoCapacity: "520 L",
      seating: "5 Seats",
      display: "56-inch MBUX Hyperscreen"
    },
    features: [
      "MBUX Hyperscreen triple display",
      "AMG RIDE CONTROL+ Air Suspension",
      "AMG Sound Experience (Cybernetic acoustics)",
      "Rear-Axle Steering (Up to 9 Degrees)",
      "Energizing Air Control Plus with HEPA Filter"
    ]
  },
  {
    id: "bmw-i7-m70-xdrive",
    name: "i7 M70 xDrive Futuristic",
    brand: "BMW",
    category: "Luxury Cars",
    bodyType: "Luxury Sedan",
    subBodyType: "Electric Sedan",
    price: "$168,500",
    priceNumeric: 168500,
    emiMonthly: "$2,210/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: true,
    isNewArrival: true,
    isBestDeal: false,
    rating: 4.92,
    reviewsCount: 56,
    year: 2026,
    mileage: "50 mi",
    transmission: "Automatic 1-Speed",
    fuelType: "Pure Electric",
    engine: "Dual Electric Motors M-Tuned",
    power: "650 HP",
    topSpeed: "155 mph",
    acceleration: "0-60 mph in 3.5s",
    batteryRange: "295 miles",
    chargingTime: "10-80% in 34 mins",
    drivetrain: "xDrive AWD",
    colorOptions: [
      { name: "Frozen Tanzanite Blue", hex: "#1E3A8A" },
      { name: "Mineral White", hex: "#FFFFFF" },
      { name: "Sapphire Black", hex: "#050B14" }
    ],
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "i7 M70 Executive", price: "$168,500", range: "295 mi", hp: "650 HP" },
      { name: "i7 M70 First Edition", price: "$182,000", range: "290 mi", hp: "650 HP" }
    ],
    overview: "The benchmark for high-tech luxury sedans. Equipped with a 31.3-inch 8K Rear Theatre Screen, automatic opening power doors, and BMW IconicGlow illuminated kidney grille.",
    specs: {
      length: "5,391 mm",
      width: "1,950 mm",
      height: "1,544 mm",
      wheelbase: "3,215 mm",
      curbWeight: "2,770 kg",
      cargoCapacity: "500 L",
      seating: "4 Seats (Executive Lounge)",
      display: "BMW Curved Display + 31.3-inch 8K Theatre Screen"
    },
    features: [
      "31.3-inch 8K Theatre Screen with Amazon Fire TV",
      "Bowers & Wilkins Diamond Surround System 1,965W",
      "BMW Interaction Bar with Dynamic Ambient Lighting",
      "Executive Lounge Seating with Recline & Footrest",
      "Automatic Soft-Close & Power Doors"
    ]
  },
  {
    id: "tesla-cybertruck-cyberbeast",
    name: "Cyberbeast Tri-Motor",
    brand: "Tesla",
    category: "Electric Cars",
    bodyType: "Pickup",
    subBodyType: "Sports Cars",
    price: "$119,900",
    priceNumeric: 119900,
    emiMonthly: "$1,580/mo",
    isCertified: true,
    isLuxury: false,
    isFeatured: true,
    isNewArrival: true,
    isBestDeal: true,
    rating: 4.87,
    reviewsCount: 89,
    year: 2025,
    mileage: "450 mi",
    transmission: "Single-Speed Direct",
    fuelType: "Pure Electric",
    engine: "Tri-Motor All-Wheel Drive",
    power: "845 HP",
    topSpeed: "130 mph",
    acceleration: "0-60 mph in 2.6s",
    batteryRange: "320 miles",
    chargingTime: "128 miles added in 15 mins",
    drivetrain: "Tri-Motor AWD with Lockers",
    colorOptions: [
      { name: "Raw Stainless Steel", hex: "#94A3B8" },
      { name: "Matte Stealth Black Wrap", hex: "#0F1724" }
    ],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "Cyberbeast Tri-Motor", price: "$119,900", range: "320 mi", hp: "845 HP" },
      { name: "Dual Motor AWD", price: "$99,900", range: "340 mi", hp: "600 HP" }
    ],
    overview: "Built for any planet. Featuring Ultra-Hard 30X Cold-Rolled Stainless-Steel Exoskeleton, Armor Glass, Steer-by-Wire, and beastly acceleration outperforming sports sedans.",
    specs: {
      length: "5,682 mm",
      width: "2,200 mm",
      height: "1,791 mm",
      wheelbase: "3,635 mm",
      curbWeight: "3,104 kg",
      cargoCapacity: "1,897 L Bed",
      seating: "5 Seats",
      display: "18.5-inch Front Touchscreen + 9.4-inch Rear Touchscreen"
    },
    features: [
      "Ultra-Hard 30X Stainless Steel Exoskeleton",
      "Steer-by-Wire Variable Ratio Steering",
      "Adaptive Air Suspension with 17.4 inches Clearance",
      "Bioweapon Defense Mode HEPA Filtration",
      "Onboard 120V & 240V Power Outlets (up to 11.5kW)"
    ]
  },
  {
    id: "porsche-911-gt3-rs",
    name: "911 GT3 RS Weissach",
    brand: "Porsche",
    category: "Sports Cars",
    bodyType: "Coupe",
    subBodyType: "Sports Cars",
    price: "$298,000",
    priceNumeric: 298000,
    emiMonthly: "$3,890/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: true,
    isNewArrival: false,
    isBestDeal: false,
    rating: 4.99,
    reviewsCount: 64,
    year: 2025,
    mileage: "800 mi",
    transmission: "7-Speed PDK Dual-Clutch",
    fuelType: "Petrol (High-Octane)",
    engine: "4.0L Naturally Aspirated Boxer-6",
    power: "518 HP @ 8,500 RPM",
    topSpeed: "184 mph",
    acceleration: "0-60 mph in 3.0s",
    batteryRange: "N/A (3.9s 0-100)",
    chargingTime: "N/A",
    drivetrain: "Rear-Wheel Drive (RWD)",
    colorOptions: [
      { name: "Ice Grey Metallic", hex: "#E2E8F0" },
      { name: "Acid Cyan Accent", hex: "#00B8FF" },
      { name: "Black Sapphire", hex: "#050B14" }
    ],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "Weissach Package", price: "$298,000", range: "Track Only", hp: "518 HP" },
      { name: "ClubSport Edition", price: "$265,000", range: "Track Spec", hp: "518 HP" }
    ],
    overview: "The ultimate track weapon made street-legal. Features Drag Reduction System (DRS), active front and rear wings producing 1,895 lbs of downforce, carbon ceramic brakes, and lightweight magnesium wheels.",
    specs: {
      length: "4,572 mm",
      width: "1,900 mm",
      height: "1,322 mm",
      wheelbase: "2,457 mm",
      curbWeight: "1,450 kg",
      cargoCapacity: "132 L Frunk",
      seating: "2 Carbon Bucket Seats",
      display: "7-inch Dual Digital Track Cluster + Central PCM"
    },
    features: [
      "Active Aerodynamic DRS (Drag Reduction System)",
      "Porsche Ceramic Composite Brakes (PCCB)",
      "Carbon Fiber Reinforced Plastic Roof, Doors & Bonnet",
      "4 Rotary Steering Wheel Switches (Rebound/Compression Control)",
      "Weissach Roll Cage & Titanium Exhaust System"
    ]
  },
  {
    id: "lucid-air-sapphire",
    name: "Air Sapphire Tri-Motor",
    brand: "Lucid",
    category: "Electric Cars",
    bodyType: "Electric Sedan",
    subBodyType: "Luxury Sedan",
    price: "$249,000",
    priceNumeric: 249000,
    emiMonthly: "$3,250/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: true,
    isNewArrival: true,
    isBestDeal: true,
    rating: 4.96,
    reviewsCount: 31,
    year: 2026,
    mileage: "0 mi (Brand New)",
    transmission: "Direct-Drive",
    fuelType: "Pure Electric",
    engine: "Tri-Motor Electric Drive",
    power: "1,237 HP",
    topSpeed: "205 mph",
    acceleration: "0-60 mph in 1.89s",
    batteryRange: "427 miles",
    chargingTime: "200 miles in 12 mins (300kW)",
    drivetrain: "Twin Rear Motor Vectoring AWD",
    colorOptions: [
      { name: "Sapphire Blue Metallic", hex: "#00B8FF" },
      { name: "Stellar White", hex: "#FFFFFF" },
      { name: "Infinite Black", hex: "#0F1724" }
    ],
    image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "Sapphire Edition", price: "$249,000", range: "427 mi", hp: "1,237 HP" },
      { name: "Grand Touring", price: "$109,900", range: "516 mi", hp: "819 HP" }
    ],
    overview: "The world's fastest production sedan. With 1,237 horsepower, 0-60 mph in under 1.89 seconds, carbon ceramic brakes standard, and a plush 5-seater glass canopy cabin.",
    specs: {
      length: "4,975 mm",
      width: "1,939 mm",
      height: "1,410 mm",
      wheelbase: "2,960 mm",
      curbWeight: "2,420 kg",
      cargoCapacity: "739 L (Frunk + Trunk)",
      seating: "5 Seats",
      display: "34-inch 5K Glass Cockpit Curved Screen"
    },
    features: [
      "Carbon Ceramic Brakes with 10-Piston Calipers",
      "34-inch 5K Floating Glass Cockpit Display",
      "DreamDrive Pro Autonomous Driving Hardware",
      "Surround-Sound 21-Speaker Surreal Sound System",
      "Track-tuned Adaptive Suspension & Vectoring"
    ]
  },
  {
    id: "audi-rs-e-tron-gt",
    name: "RS e-tron GT Performance",
    brand: "Audi",
    category: "Electric Cars",
    bodyType: "Electric Sedan",
    subBodyType: "Sports Cars",
    price: "$147,500",
    priceNumeric: 147500,
    emiMonthly: "$1,940/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: false,
    isNewArrival: false,
    isBestDeal: true,
    rating: 4.88,
    reviewsCount: 50,
    year: 2025,
    mileage: "2,400 mi",
    transmission: "2-Speed Rear Transmission",
    fuelType: "Pure Electric",
    engine: "Dual Electric Motors",
    power: "912 HP (Boost Mode)",
    topSpeed: "155 mph",
    acceleration: "0-60 mph in 2.5s",
    batteryRange: "372 miles",
    chargingTime: "10-80% in 18 mins",
    drivetrain: "quattro AWD",
    colorOptions: [
      { name: "Tactical Green", hex: "#1E293B" },
      { name: "Daytona Grey", hex: "#475569" },
      { name: "Cyan Spark", hex: "#00B8FF" }
    ],
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "RS Performance", price: "$147,500", range: "372 mi", hp: "912 HP" },
      { name: "Standard e-tron GT", price: "$106,500", range: "300 mi", hp: "522 HP" }
    ],
    overview: "Audi's electric pinnacle. Sculpted aerodynamic bodywork with Matrix LED headlights featuring Audi laser light, adaptive air suspension, and quattro electric torque vectoring.",
    specs: {
      length: "4,989 mm",
      width: "1,964 mm",
      height: "1,396 mm",
      wheelbase: "2,900 mm",
      curbWeight: "2,350 kg",
      cargoCapacity: "405 L",
      seating: "5 Seats",
      display: "Audi Virtual Cockpit Plus + 10.1-inch MMI Touch"
    },
    features: [
      "Active Air Suspension with Speed Control",
      "Bang & Olufsen 3D Premium Sound System",
      "Carbo-Ceramic Brakes with Tungsten Coating",
      "Matrix LED Headlights with Laser Spot Technology",
      "Rear-Wheel Steering System"
    ]
  },
  {
    id: "land-rover-range-rover-sv",
    name: "Range Rover SV P615 V8",
    brand: "Jeep",
    category: "SUV",
    bodyType: "SUV",
    subBodyType: "Luxury Sedan",
    price: "$235,000",
    priceNumeric: 235000,
    emiMonthly: "$3,100/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: true,
    isNewArrival: false,
    isBestDeal: false,
    rating: 4.93,
    reviewsCount: 29,
    year: 2025,
    mileage: "3,100 mi",
    transmission: "8-Speed Automatic",
    fuelType: "Petrol Mild-Hybrid",
    engine: "4.4L Twin-Turbo V8",
    power: "615 HP",
    topSpeed: "162 mph",
    acceleration: "0-60 mph in 4.3s",
    batteryRange: "N/A",
    chargingTime: "N/A",
    drivetrain: "All-Wheel Drive with Low Range",
    colorOptions: [
      { name: "Velocity Cyan Satin", hex: "#00B8FF" },
      { name: "Batallion Grey", hex: "#334155" },
      { name: "Charente Grey", hex: "#1E293B" }
    ],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "SV Signature Suite", price: "$235,000", range: "V8 Twin-Turbo", hp: "615 HP" },
      { name: "Autobiography", price: "$175,000", range: "Mild Hybrid", hp: "523 HP" }
    ],
    overview: "The zenith of luxury off-roading. Crafted with ceramic controls, executive class rear seating with champagne cooler, and active noise-cancelling headrest speakers.",
    specs: {
      length: "5,052 mm",
      width: "2,047 mm",
      height: "1,870 mm",
      wheelbase: "2,997 mm",
      curbWeight: "2,815 kg",
      cargoCapacity: "818 L",
      seating: "4 Executive Seats",
      display: "13.1-inch Curved Touchscreen Pivi Pro"
    },
    features: [
      "SV Signature Suite Rear Lounge with Electric Club Table",
      "Active Noise Cancellation in Headrests",
      "Meridian Signature Sound System (35 Speakers, 1,600W)",
      "All-Wheel Steering & Electronic Air Suspension",
      "Wading Depth Up to 900mm with 3D Surround Camera"
    ]
  },
  {
    id: "byd-yangwang-u9-hypercar",
    name: "Yangwang U9 Cyber Quad",
    brand: "BYD",
    category: "Sports Cars",
    bodyType: "Sports Cars",
    subBodyType: "Electric Sedan",
    price: "$230,000",
    priceNumeric: 230000,
    emiMonthly: "$3,050/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: true,
    isNewArrival: true,
    isBestDeal: true,
    rating: 4.97,
    reviewsCount: 19,
    year: 2026,
    mileage: "0 mi (Brand New)",
    transmission: "Quad-Motor Direct Drive",
    fuelType: "Pure Electric",
    engine: "e4 Quad Independent Motors",
    power: "1,300 HP",
    topSpeed: "208 mph",
    acceleration: "0-60 mph in 2.36s",
    batteryRange: "280 miles",
    chargingTime: "500kW Dual Plug Charging (10-80% in 10 mins)",
    drivetrain: "e4 Independent 4-Wheel Torque Vectoring",
    colorOptions: [
      { name: "Electric Cyan", hex: "#00B8FF" },
      { name: "Midnight Purple", hex: "#1E1B4B" },
      { name: "Supernova Red", hex: "#FF5252" }
    ],
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "U9 Quad Motor", price: "$230,000", range: "280 mi", hp: "1,300 HP" }
    ],
    overview: "Equipped with DiSus-X Intelligent Hydraulic Body Control System capable of dancing, jumping, and driving on three wheels. A futuristic technological marvel.",
    specs: {
      length: "4,966 mm",
      width: "2,029 mm",
      height: "1,295 mm",
      wheelbase: "2,900 mm",
      curbWeight: "2,475 kg",
      cargoCapacity: "200 L",
      seating: "2 Sport Buckets",
      display: "Dual Cockpit Screen System with Carbon Fiber Trim"
    },
    features: [
      "DiSus-X Active Hydraulic Body Control",
      "e4 Quad Motor Independent Drive with Zero Tank Turn",
      "Carbon Fiber Monocoque Structure",
      "500kW Dual-Plug Ultra-Fast Charging",
      "Active Aerodynamic Carbon Rear Wing"
    ]
  },
  {
    id: "volvo-ex90-twin-motor",
    name: "EX90 Ultra Safe SUV",
    brand: "Volvo",
    category: "SUV",
    bodyType: "SUV",
    subBodyType: "Electric SUV",
    price: "$89,900",
    priceNumeric: 89900,
    emiMonthly: "$1,180/mo",
    isCertified: true,
    isLuxury: true,
    isFeatured: false,
    isNewArrival: true,
    isBestDeal: true,
    rating: 4.91,
    reviewsCount: 45,
    year: 2026,
    mileage: "100 mi",
    transmission: "Automatic Direct",
    fuelType: "Pure Electric",
    engine: "Twin Motor Performance",
    power: "517 HP",
    topSpeed: "112 mph",
    acceleration: "0-60 mph in 4.7s",
    batteryRange: "300 miles",
    chargingTime: "10-80% in 30 mins",
    drivetrain: "Twin Motor AWD",
    colorOptions: [
      { name: "Vapor Grey", hex: "#64748B" },
      { name: "Denim Blue", hex: "#00B8FF" },
      { name: "Onyx Black", hex: "#050B14" }
    ],
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "Ultra Performance AWD", price: "$89,900", range: "300 mi", hp: "517 HP" },
      { name: "Plus Twin Motor", price: "$79,900", range: "310 mi", hp: "408 HP" }
    ],
    overview: "Volvo's safest 7-seater SUV ever created. Powered by Luminar Roof LiDAR, NVIDIA DRIVE Orin supercomputing core, and Bowers & Wilkins Dolby Atmos sound system.",
    specs: {
      length: "5,037 mm",
      width: "1,964 mm",
      height: "1,747 mm",
      wheelbase: "2,985 mm",
      curbWeight: "2,818 kg",
      cargoCapacity: "655 L (3rd Row Folded)",
      seating: "7 Seats",
      display: "14.5-inch Center Display Powered by Google Built-in"
    },
    features: [
      "Roof-integrated Luminar Iris LiDAR Sensor",
      "Driver Understanding System with Occupant Sensing",
      "Bowers & Wilkins 25-Speaker System with Dolby Atmos",
      "Plug & Charge Automatic Billing",
      "Bi-directional V2G Home Charging"
    ]
  },
  {
    id: "mahindra-be6-ev",
    name: "BE 06 Vision EV",
    brand: "Mahindra",
    category: "Electric Cars",
    bodyType: "Compact SUV",
    subBodyType: "Electric SUV",
    price: "$42,000",
    priceNumeric: 42000,
    emiMonthly: "$560/mo",
    isCertified: true,
    isLuxury: false,
    isFeatured: true,
    isNewArrival: true,
    isBestDeal: true,
    rating: 4.84,
    reviewsCount: 77,
    year: 2026,
    mileage: "0 mi (Brand New)",
    transmission: "Single-Speed Automatic",
    fuelType: "Pure Electric",
    engine: "INGLO Architecture Electric Motor",
    power: "335 HP",
    topSpeed: "124 mph",
    acceleration: "0-60 mph in 5.8s",
    batteryRange: "285 miles",
    chargingTime: "20-80% in 20 mins",
    drivetrain: "Rear-Wheel Drive / AWD Dual Motor Option",
    colorOptions: [
      { name: "Cyber Teal", hex: "#00B8FF" },
      { name: "Stealth Grey", hex: "#334155" },
      { name: "Arctic White", hex: "#FFFFFF" }
    ],
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "BE.05 Pack 3 RWD", price: "$42,000", range: "285 mi", hp: "335 HP" },
      { name: "BE.05 Dual Motor AWD", price: "$48,500", range: "260 mi", hp: "390 HP" }
    ],
    overview: "Built on Mahindra's cutting-edge INGLO platform, featuring bold sharp aero-cuts, dual panoramic screens, semi-autonomous driving, and futuristic race-inspired cockpit.",
    specs: {
      length: "4,370 mm",
      width: "1,900 mm",
      height: "1,635 mm",
      wheelbase: "2,775 mm",
      curbWeight: "1,950 kg",
      cargoCapacity: "450 L",
      seating: "5 Seats",
      display: "Dual 12.3-inch Curved HD Screens"
    },
    features: [
      "INGLO Modular Electric Platform",
      "Level 2+ ADAS with 5 Radars & 12 Ultrasonic Sensors",
      "Sonic Soundscape tuned by AR Rahman",
      "Steer-by-Wire Flight Yoke Ergonomics",
      "Vehicle-to-Load (V2L) Power Sharing"
    ]
  },
  {
    id: "tata-curvv-ev-empowered",
    name: "Curvv EV Coupe",
    brand: "Tata",
    category: "Electric Cars",
    bodyType: "Coupe",
    subBodyType: "Compact SUV",
    price: "$35,500",
    priceNumeric: 35500,
    emiMonthly: "$470/mo",
    isCertified: true,
    isLuxury: false,
    isFeatured: false,
    isNewArrival: true,
    isBestDeal: true,
    rating: 4.82,
    reviewsCount: 92,
    year: 2026,
    mileage: "30 mi",
    transmission: "Automatic 1-Speed",
    fuelType: "Pure Electric",
    engine: "acti.ev Gen-2 Motor",
    power: "167 HP",
    topSpeed: "100 mph",
    acceleration: "0-60 mph in 8.6s",
    batteryRange: "312 miles",
    chargingTime: "10-80% in 40 mins",
    drivetrain: "Front-Wheel Drive",
    colorOptions: [
      { name: "Virtual Sunrise Cyan", hex: "#00B8FF" },
      { name: "Pure Grey", hex: "#475569" },
      { name: "Pristine White", hex: "#FFFFFF" }
    ],
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "Empowered+ 55kWh", price: "$35,500", range: "312 mi", hp: "167 HP" },
      { name: "Creative 45kWh", price: "$29,900", range: "250 mi", hp: "150 HP" }
    ],
    overview: "India's premier SUV Coupe with futuristic aerodynamic profile, gesture-controlled power tailgate, Arcade.ev app suite, and multi-mode regenerative braking.",
    specs: {
      length: "4,310 mm",
      width: "1,810 mm",
      height: "1,637 mm",
      wheelbase: "2,560 mm",
      curbWeight: "1,650 kg",
      cargoCapacity: "500 L",
      seating: "5 Seats",
      display: "12.3-inch Cinematic Touchscreen by HARMAN"
    },
    features: [
      "acti.ev Architecture with liquid-cooled battery",
      "JBL Cinema 9-Speaker Audio with Spatial Modes",
      "Gesture-Controlled Powered Tailgate",
      "Front Ventilated Leatherette Seats",
      "V2V & V2L Charging Support"
    ]
  },
  {
    id: "scania-r650-v8-commercial",
    name: "Scania V8 770 Heavy Hauler",
    brand: "Volkswagen",
    category: "Commercial Vehicles",
    bodyType: "Commercial",
    subBodyType: "Commercial",
    price: "$195,000",
    priceNumeric: 195000,
    emiMonthly: "$2,600/mo",
    isCertified: true,
    isLuxury: false,
    isFeatured: false,
    isNewArrival: false,
    isBestDeal: false,
    rating: 4.90,
    reviewsCount: 18,
    year: 2025,
    mileage: "12,000 mi",
    transmission: "12+2 Speed Opticruise Automated",
    fuelType: "Diesel HVO / Biodiesel Compatible",
    engine: "16.4L V8 Turbo Diesel",
    power: "770 HP / 3,700 Nm",
    topSpeed: "85 mph (Limited)",
    acceleration: "Heavy Duty High Torque",
    batteryRange: "N/A (1,200 mile fuel range)",
    chargingTime: "N/A",
    drivetrain: "6x4 Twin Axle Drive",
    colorOptions: [
      { name: "Apex Metallic Cyan", hex: "#00B8FF" },
      { name: "Frost White", hex: "#FFFFFF" }
    ],
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=80"
    ],
    variants: [
      { name: "770 V8 6x4 Heavy Transport", price: "$195,000", range: "3,700 Nm", hp: "770 HP" }
    ],
    overview: "The world's most powerful production truck engine. Built for heavy transport, long-haul logistics with climate-controlled luxury sleeper cabin.",
    specs: {
      length: "6,800 mm",
      width: "2,550 mm",
      height: "3,950 mm",
      wheelbase: "3,950 mm",
      curbWeight: "9,800 kg",
      cargoCapacity: "60-Ton Towing",
      seating: "2 Driver Beds",
      display: "Scania Smart Dash digital cockpit"
    },
    features: [
      "Scania Opticruise Automated Gearbox with Predictive Cruise",
      "Active Driver Support & Lane Keep Assist",
      "Executive Leather Sleeper Bunk with Refrigerator",
      "Retarder 4100+ Auxiliary Braking",
      "Fleet Telemetry Telematics Unit"
    ]
  }
];

export const BRANDS_LIST = [
  { id: "mercedes", name: "Mercedes-Benz", logo: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=400&q=80", origin: "Germany", totalModels: 14, tag: "The Best or Nothing" },
  { id: "bmw", name: "BMW", logo: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80", origin: "Germany", totalModels: 16, tag: "Sheer Driving Pleasure" },
  { id: "audi", name: "Audi", logo: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=400&q=80", origin: "Germany", totalModels: 12, tag: "Vorsprung durch Technik" },
  { id: "porsche", name: "Porsche", logo: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80", origin: "Germany", totalModels: 9, tag: "Driven by Dreams" },
  { id: "tesla", name: "Tesla", logo: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=400&q=80", origin: "USA", totalModels: 6, tag: "Accelerating Sustainable Energy" },
  { id: "lucid", name: "Lucid", logo: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=400&q=80", origin: "USA", totalModels: 4, tag: "First Principles Engineering" },
  { id: "byd", name: "BYD", logo: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=400&q=80", origin: "China", totalModels: 10, tag: "Build Your Dreams" },
  { id: "volvo", name: "Volvo", logo: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80", origin: "Sweden", totalModels: 8, tag: "For Life & Safety" },
  { id: "jeep", name: "Jeep / Range Rover", logo: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=400&q=80", origin: "UK/USA", totalModels: 7, tag: "Go Anywhere" },
  { id: "mahindra", name: "Mahindra", logo: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=400&q=80", origin: "India", totalModels: 11, tag: "Rise to Conquer" },
  { id: "tata", name: "Tata Motors", logo: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=400&q=80", origin: "India", totalModels: 15, tag: "Connecting Aspirations" },
  { id: "volkswagen", name: "Volkswagen Group", logo: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=400&q=80", origin: "Germany", totalModels: 18, tag: "Motion for All" }
];

export const BODY_TYPES = [
  { id: "suv", name: "SUV", count: 42, icon: "Truck", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=600&q=80" },
  { id: "sedan", name: "Sedan", count: 35, icon: "Car", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80" },
  { id: "luxury", name: "Luxury Cars", count: 28, icon: "Crown", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80" },
  { id: "sports", name: "Sports Cars", count: 19, icon: "Zap", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80" },
  { id: "electric", name: "Electric Cars", count: 31, icon: "BatteryCharging", image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&q=80" },
  { id: "commercial", name: "Commercial Vehicles", count: 14, icon: "Shield", image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80" }
];

export const SERVICES_LIST = [
  { id: "insurance", title: "Insurance & Coverage", icon: "ShieldCheck", desc: "Instant zero-depreciation coverage with 1-click claim settlement." },
  { id: "finance", title: "Instant Supercar Finance", icon: "DollarSign", desc: "Custom low interest rates, flexible tenure up to 84 months, instant approvals." },
  { id: "emi-calculator", title: "EMI & Cost Calculator", icon: "Calculator", desc: "Real-time loan calculation with dynamic interest rate comparison." },
  { id: "roadside-assistance", title: "24/7 Roadside Assist", icon: "Navigation", desc: "Global GPS dispatch vehicle assistance within 30 minutes guaranteed." },
  { id: "warranty", title: "Velocity Shield Warranty", icon: "Award", desc: "Up to 5 years bumper-to-bumper extended warranty included." },
  { id: "car-exchange", title: "Instant Car Exchange", icon: "Repeat", desc: "Trade in any existing vehicle at 100% fair market evaluation value." },
  { id: "periodic-service", title: "Periodic Cyber Service", icon: "Wrench", desc: "Telemetry-assisted diagnostic servicing with complimentary home pickup." },
  { id: "battery-replacement", title: "EV Battery Health & Swap", icon: "Battery", desc: "State-of-health diagnostic checks and ultra-high efficiency swaps." },
  { id: "tyres", title: "Performance Tyres & Balancing", icon: "Disc", desc: "Formula 1 compound summer, track & winter performance fitments." },
  { id: "accessories", title: "Cybertronic Accessories", icon: "Cpu", desc: "Official carbon trims, forged wheels, aero wings & telemetry modules." },
  { id: "car-spa", title: "Deep Hydro Detailing Spa", icon: "Sparkles", desc: "Ultrasonic interior sterilization & paint-safe nano foam wash." },
  { id: "paint-protection", title: "Stealth Paint Protection (PPF)", icon: "Layers", desc: "Self-healing TPU hydrophobic wrap with 10-year anti-yellowing warranty." },
  { id: "ceramic-coating", title: "9H Titanium Ceramic Coating", icon: "Sun", desc: "Deep mirror finish, chemical resistance, UV protection shield." }
];

export const REVIEWS_LIST = [
  {
    id: 1,
    name: "Alexander Vance",
    role: "Formula 3 Driver & Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    carPurchased: "Porsche 911 GT3 RS",
    rating: 5,
    comment: "Velocity Motors exceeded every standard. The test drive was delivered directly to my private racetrack setup. Transparent pricing, zero delay on title transfer, and flawless telemetry support."
  },
  {
    id: 2,
    name: "Dr. Elena Rostova",
    role: "AI Robotics Lead Scientist",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    carPurchased: "Lucid Air Sapphire",
    rating: 5,
    comment: "Buying an EV with 1,237 HP required expert technical advice. The Velocity Motors concierge walked me through every thermal management spec and customized my finance package in under 15 minutes."
  },
  {
    id: 3,
    name: "Marcus Thorne",
    role: "Venture Capital Partner",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    carPurchased: "Mercedes AMG EQE 53",
    rating: 5,
    comment: "The showroom ambiance and seamless online reservation system feel lightyears ahead of old-school dealerships. Best luxury vehicle purchase experience of my lifetime."
  }
];

export const BLOGS_LIST = [
  {
    id: "solid-state-batteries-2026",
    title: "The Solid-State Revolution: 800 Miles on a Single 10-Minute Charge",
    category: "EV Technology",
    date: "August 2026",
    author: "Velocity Tech Labs",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
    summary: "How next-generation electrolyte chemistry is eliminating range anxiety and quadrupling power density for upcoming hyper-cars.",
    content: "The automotive landscape is undergoing its most profound structural shift since the invention of the assembly line. Solid-state lithium-metal batteries operate with solid inorganic electrolyte materials rather than flammable liquid solvents..."
  },
  {
    id: "active-aerodynamics-hypercars",
    title: "Ground Effect & Active Wings: Formula 1 Tech in Street-Legal Supercars",
    category: "Engineering",
    date: "July 2026",
    author: "Chief Aero Designer",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    summary: "Exploring how DRS flaps, venturi tunnels, and active ride height adjusters create 1,000+ kg of cornering downforce.",
    content: "When traveling at speeds exceeding 180 mph, mechanical grip alone is insufficient. Modern hypercars rely heavily on dynamic fluid dynamics..."
  },
  {
    id: "autonomous-level-3-future",
    title: "Level 3 Autonomy Verified: Hands-Free Highway Driving at 90 MPH",
    category: "AI & Telemetry",
    date: "July 2026",
    author: "Robotics Core Team",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
    summary: "How multi-sensor fusion combining 1550nm LiDAR, millimeter-wave radar, and neural vision engines ensures 99.999% fail-safe safety.",
    content: "Autonomous driving is moving from experimental beta software to certified legally approved hands-off mobility systems..."
  }
];

export const FAQS_LIST = [
  {
    q: "How does Velocity Motors verify pre-owned luxury vehicles?",
    a: "Every certified vehicle in our collection undergoes a rigorous 220-point digital telemetry inspection, laser frame alignment analysis, battery degradation test, and complete background history verification before being presented."
  },
  {
    q: "Can I schedule a home test drive for high-end luxury & sports cars?",
    a: "Yes. Velocity Motors offers doorstep white-glove test drive delivery. Simply select your desired model, date, and address, and our specialized car specialist will bring the vehicle directly to your residence or workplace."
  },
  {
    q: "What warranty comes included with Velocity Motors cars?",
    a: "All certified vehicles come standard with our 1-Year/15,000-Mile Velocity Shield Warranty, expandable up to 5 full years. This covers electric powertrain, suspension, high-voltage battery modules, and luxury electronics."
  },
  {
    q: "How does instant car valuation and trade-in exchange work?",
    a: "Our digital valuation engine evaluates real-time market auction data, vehicle condition, and mileage to offer you top market value within 60 seconds. You can apply this value directly as a down payment for your new vehicle."
  },
  {
    q: "What financing options are available for electric and luxury supercars?",
    a: "We partner with top global private financial institutions offering APR starting as low as 4.29%, flexible balloon payments, zero-down payment options, and lease-to-own programs customized to your portfolio."
  }
];
