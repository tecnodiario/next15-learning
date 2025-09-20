// Cambia il nome del database se vuoi
use('nomads_app');

// Inseriamo alcuni ristoranti di esempio
db.restaurants.insertMany([
  {
    name: "Trattoria Da Mario",
    city: "Torino",
    priceLevel: 2, // 1 = economico, 4 = lusso
    rating: 4.5,
    cuisines: ["italiana", "pizza"],
    amenities: ["wifi", "outdoor"],
    geo: { lat: 45.0703, lng: 7.6869 },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Sushi Zen",
    city: "Milano",
    priceLevel: 3,
    rating: 4.8,
    cuisines: ["giapponese"],
    amenities: ["delivery", "vegan"],
    geo: { lat: 45.4642, lng: 9.19 },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Café Roma",
    city: "Roma",
    priceLevel: 1,
    rating: 4.2,
    cuisines: ["caffetteria"],
    amenities: ["wifi"],
    geo: { lat: 41.9028, lng: 12.4964 },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "La Griglia",
    city: "Firenze",
    priceLevel: 2,
    rating: 4.6,
    cuisines: ["carne", "mediterranea"],
    amenities: ["wifi", "meeting"],
    geo: { lat: 43.7696, lng: 11.2558 },
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// ---- Query di test ----

// Tutti i ristoranti
db.restaurants.find({});

// Filtra per città
db.restaurants.find({ city: "Torino" });

// Filtra per fascia di prezzo (<= 2)
db.restaurants.find({ priceLevel: { $lte: 2 } });

// Filtra per cucina che contiene "giapponese"
db.restaurants.find({ cuisines: "giapponese" });

// Ordinamento per rating (decrescente)
db.restaurants.find({}).sort({ rating: -1 });
