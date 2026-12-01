require("dotenv").config();
const pool = require("./config/db");

// 25 realistic dummy hotels across India with valid latitude, longitude, price, and local images
const dummyHotels = [
  {
    title: "Ocean Breeze Resort Chennai",
    description:
      "A peaceful beachfront resort along East Coast Road featuring sea-facing suites, an infinity swimming pool, spa wellness center, and fresh coastal dining.",
    image_path: "/uploads/seed/resort-beach.jpg",
    latitude: 12.8235,
    longitude: 80.2442,
    price: 3800,
  },
  {
    title: "Green Valley Inn Ooty",
    description:
      "Nestled near Botanical Garden Road in the Nilgiri hills, offering misty valley views, cozy fireplace rooms, organic breakfast, and guided tea estate walks.",
    image_path: "/uploads/seed/mountain-lodge.jpg",
    latitude: 11.4102,
    longitude: 76.695,
    price: 2400,
  },
  {
    title: "The Royal Residency Coimbatore",
    description:
      "Modern business and family stay in Race Course area with spacious executive suites, rooftop dining, high-speed Wi-Fi, and quick airport connectivity.",
    image_path: "/uploads/seed/city-luxury.jpg",
    latitude: 11.0018,
    longitude: 76.9628,
    price: 2900,
  },
  {
    title: "Mountain View Suites Kodaikanal",
    description:
      "Overlooking Kodaikanal Lake and pine forests, this serene retreat includes private balconies, bonfire evenings, and warm homemade South Indian cuisine.",
    image_path: "/uploads/seed/lakeside-villa.jpg",
    latitude: 10.2381,
    longitude: 77.4892,
    price: 3200,
  },
  {
    title: "Chettinad Heritage Mansion",
    description:
      "Restored courtyard palace in Karaikudi showcasing hand-painted Athangudi tiles, teak pillars, traditional Chettinad feasts, and serene veranda lounges.",
    image_path: "/uploads/seed/heritage-palace.jpg",
    latitude: 10.0735,
    longitude: 78.7732,
    price: 4500,
  },
  {
    title: "Marina Bay Boutique Hotel",
    description:
      "Steps away from Marina Beach in Chennai, offering bright contemporary rooms, 24-hour cafe service, and easy access to cultural landmarks.",
    image_path: "/uploads/seed/city-luxury.jpg",
    latitude: 13.0499,
    longitude: 80.2824,
    price: 2700,
  },
  {
    title: "Velvet Mist Cottage Munnar",
    description:
      "Surrounded by emerald tea plantations in Munnar with panoramic sunrise views, private decks, trekking trails, and aromatic spice garden tours.",
    image_path: "/uploads/seed/mountain-lodge.jpg",
    latitude: 10.0889,
    longitude: 77.0595,
    price: 3400,
  },
  {
    title: "Backwater Serenity Villa Alleppey",
    description:
      "Calm lakeside stay on Vembanad Lake offering private wooden decks, Ayurvedic massages, sunrise canoe rides, and authentic Kerala seafood.",
    image_path: "/uploads/seed/lakeside-villa.jpg",
    latitude: 9.4981,
    longitude: 76.3388,
    price: 4200,
  },
  {
    title: "Mahabalipuram Shore Retreat",
    description:
      "Coastal resort near Shore Temple with private cabanas, palm-fringed pools, surf lessons, and relaxing oceanfront sunset lounges.",
    image_path: "/uploads/seed/resort-beach.jpg",
    latitude: 12.6168,
    longitude: 80.1945,
    price: 3600,
  },
  {
    title: "Amber Courtyard Palace Jaipur",
    description:
      "Regal sandstone heritage hotel featuring arched verandas, lush royal gardens, cultural folk evenings, and rooftop views of historic Jaipur.",
    image_path: "/uploads/seed/heritage-palace.jpg",
    latitude: 26.9124,
    longitude: 75.7873,
    price: 5800,
  },
  {
    title: "Indiranagar Urban Suites Bengaluru",
    description:
      "Stylish boutique hotel in Bengaluru's vibrant Indiranagar district, ideal for workations with ergonomic desks, craft coffee bar, and terrace lounge.",
    image_path: "/uploads/seed/city-luxury.jpg",
    latitude: 12.9784,
    longitude: 77.6408,
    price: 3500,
  },
  {
    title: "Yercaud Pine Ridge Stay",
    description:
      "Quiet hilltop retreat in the Shevaroy hills featuring cool cedar breezes, cozy rooms, coffee estate walks, and lakefront picnic spots.",
    image_path: "/uploads/seed/mountain-lodge.jpg",
    latitude: 11.7753,
    longitude: 78.2093,
    price: 1950,
  },
  {
    title: "Pondicherry French Quarter Inn",
    description:
      "Charming yellow-walled villa in White Town just a short stroll from Promenade Beach, featuring courtyard dining and vintage coastal architecture.",
    image_path: "/uploads/seed/heritage-palace.jpg",
    latitude: 11.9341,
    longitude: 79.8358,
    price: 3100,
  },
  {
    title: "Kovalam Palm Cove Resort",
    description:
      "Sun-drenched beach hotel overlooking Lighthouse Beach in Kovalam with Ayurvedic spa therapies, sea-view balconies, and lagoon pool.",
    image_path: "/uploads/seed/resort-beach.jpg",
    latitude: 8.4004,
    longitude: 76.9787,
    price: 4400,
  },
  {
    title: "Kumarakom Lagoon Escape",
    description:
      "Peaceful waterfront cottages tucked under coconut palms along Kerala's backwaters, complete with infinity pool and bird sanctuary tours.",
    image_path: "/uploads/seed/lakeside-villa.jpg",
    latitude: 9.6175,
    longitude: 76.4301,
    price: 4900,
  },
  {
    title: "Tiruppur Textile City Comforts",
    description:
      "Convenient stay on Avinashi Road offering clean modern rooms, complimentary breakfast buffet, conference hall, and ample parking.",
    image_path: "/uploads/seed/city-luxury.jpg",
    latitude: 11.1085,
    longitude: 77.3411,
    price: 1650,
  },
  {
    title: "Coorg Coffee Blossom Lodge",
    description:
      "Hidden inside a working arabica coffee estate in Madikeri with wooden chalets, misty morning walks, and authentic Kodava cuisine.",
    image_path: "/uploads/seed/mountain-lodge.jpg",
    latitude: 12.4244,
    longitude: 75.7382,
    price: 3300,
  },
  {
    title: "Udaipur Lakefront Haveli",
    description:
      "Romantic white-marble heritage haveli overlooking Lake Pichola with Jharokha window seating, candlelight rooftop dining, and boat rides.",
    image_path: "/uploads/seed/heritage-palace.jpg",
    latitude: 24.5764,
    longitude: 73.6835,
    price: 6500,
  },
  {
    title: "Varkala Cliffside Stay",
    description:
      "Relaxed coastal retreat perched above Varkala's red cliffs offering panoramic Arabian Sea views, morning yoga deck, and breezy rooms.",
    image_path: "/uploads/seed/resort-beach.jpg",
    latitude: 8.7379,
    longitude: 76.7163,
    price: 2600,
  },
  {
    title: "Nainital Emerald Lake Villa",
    description:
      "Scenic lakeside boutique property near Naini Lake with pine-framed balconies, boating access, and warm Himalayan hospitality.",
    image_path: "/uploads/seed/lakeside-villa.jpg",
    latitude: 29.3803,
    longitude: 79.4636,
    price: 3700,
  },
  {
    title: "Madurai Temple View Residency",
    description:
      "Welcoming family hotel in the heart of Madurai with comfortable air-conditioned rooms, pure vegetarian restaurant, and city tour desk.",
    image_path: "/uploads/seed/city-luxury.jpg",
    latitude: 9.9252,
    longitude: 78.1198,
    price: 1850,
  },
  {
    title: "Wayanad Rainforest Canopy",
    description:
      "Eco-friendly hillside lodge nestled near Vythiri rainforests featuring bamboo cottages, waterfall treks, and serene birdwatching balconies.",
    image_path: "/uploads/seed/mountain-lodge.jpg",
    latitude: 11.5518,
    longitude: 76.0209,
    price: 3950,
  },
  {
    title: "Goa Calangute Sun Resort",
    description:
      "Vibrant tropical resort near Calangute Beach with swim-up pool bar, spacious family villas, live acoustic nights, and bicycle rentals.",
    image_path: "/uploads/seed/resort-beach.jpg",
    latitude: 15.5439,
    longitude: 73.7553,
    price: 4100,
  },
  {
    title: "Mysore Royal Heritage Inn",
    description:
      "Classic heritage property near Mysore Palace boasting arched colonnades, manicured lawns, traditional South Indian filter coffee, and quiet suites.",
    image_path: "/uploads/seed/heritage-palace.jpg",
    latitude: 12.3051,
    longitude: 76.6552,
    price: 2800,
  },
  {
    title: "Bhopal Upper Lake Retreat",
    description:
      "Tranquil waterfront hotel along Bhojtal lake featuring sunset promenade seating, airy suites, and peaceful garden courtyards.",
    image_path: "/uploads/seed/lakeside-villa.jpg",
    latitude: 23.2599,
    longitude: 77.3812,
    price: 2250,
  },
];

async function seedDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS hotels (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        image_path TEXT NOT NULL,
        latitude DOUBLE PRECISION NOT NULL,
        longitude DOUBLE PRECISION NOT NULL,
        price NUMERIC(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const existing = await pool.query("SELECT title FROM hotels");
    const existingTitles = new Set(existing.rows.map((row) => row.title));

    let insertedCount = 0;
    for (const hotel of dummyHotels) {
      if (!existingTitles.has(hotel.title)) {
        await pool.query(
          `INSERT INTO hotels (title, description, image_path, latitude, longitude, price)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [
            hotel.title,
            hotel.description,
            hotel.image_path,
            hotel.latitude,
            hotel.longitude,
            hotel.price,
          ]
        );
        insertedCount++;
      }
    }

    const total = await pool.query("SELECT COUNT(*) FROM hotels");
    console.log(`Seed complete: inserted ${insertedCount} dummy hotels. Total hotels in DB: ${total.rows[0].count}`);
  } catch (error) {
    console.error("Seed Error:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedDatabase();
