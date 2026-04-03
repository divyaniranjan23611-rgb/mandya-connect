require("dotenv").config({ path: "./backend/.env" });
const mongoose = require("mongoose");
const Place = require("./models/Place");
const Food = require("./models/Food");
const Event = require("./models/Event");

const places = [
    {
        name: "Brindavan Gardens",
        description: "Experience the magical musical fountains and symmetrical botanical beauty of this world-famous garden.",
        imageUrl: "/assets/brindavan_gardens_1774717691633.png",
        category: "Nature",
        distance: "20 km from Mysore",
        travelOptions: { bus: "₹20 - ₹60", auto: "₹30 + ₹15/km", taxi: "₹12 - ₹18/km" },
        travelGuide: {
            bestTime: "September to March (Evenings for fountains)",
            howToVisit: "Accessible by KSRTC buses from Mysore and Mandya.",
            tips: "Arrive after 6 PM for the musical fountain show."
        },
        itinerary: ["Balmuri Falls", "Ranganathittu Bird Sanctuary"],
        mapLink: "https://www.google.com/maps/search/Brindavan+Gardens+Mandya"
    },
    {
        name: "KRS Dam",
        description: "A majestic stone structure and the expansive blue water of the reservoir behind it. A feat of engineering.",
        imageUrl: "/assets/krs_dam_1774717716090.png",
        category: "Historical",
        distance: "19 km from Mandya",
        travelOptions: { bus: "₹15 - ₹50", auto: "₹30 + ₹15/km", taxi: "₹12 - ₹18/km" },
        travelGuide: {
            bestTime: "Monsoon (August-September) for full reservoir views.",
            howToVisit: "Direct buses from Mandya bus stand.",
            tips: "Check dam water levels before visiting."
        },
        itinerary: ["Brindavan Gardens", "Venugopala Swamy Temple"],
        mapLink: "https://www.google.com/maps/search/KRS+Dam+Mandya"
    },
    {
        name: "Shivanasamudra Falls",
        description: "Watch the Cauvery river split into twin falls, Gaganachukki and Bharachukki, in a thundering display.",
        imageUrl: "/assets/shivanasamudra_falls_1774717765389.png",
        category: "Nature",
        distance: "78 km from Mandya",
        travelOptions: { bus: "₹80 - ₹150", auto: "₹30 + ₹15/km", taxi: "₹12 - ₹18/km" },
        travelGuide: {
            bestTime: "July to September (Monsoon peak)",
            howToVisit: "Buses from Mandya or Malavalli.",
            tips: "Wear non-slip footwear as it gets misty."
        },
        itinerary: ["Talakadu", "Somnathpur Temple"],
        mapLink: "https://www.google.com/maps/search/Shivanasamudra+Falls"
    },
    {
        name: "Srirangapatna",
        description: "The ancient Ranganathaswamy Temple and the historic island town of Tipu Sultan.",
        imageUrl: "/assets/srirangapatna_temple_1774717816708.png",
        category: "Temple",
        distance: "15 km from Mandya",
        travelOptions: { bus: "₹15 - ₹30", auto: "₹30 + ₹15/km", taxi: "₹12 - ₹18/km" },
        travelGuide: {
            bestTime: "September to March",
            howToVisit: "All Bangalore-Mysore trains and buses stop here.",
            tips: "Visit the Ranganathaswamy Temple early morning."
        },
        itinerary: ["Tipu Sultan Summer Palace", "Dariya Daulat Bagh"],
        mapLink: "https://www.google.com/maps/search/Srirangapatna+Temple"
    },
    {
        name: "Ranganathittu Bird Sanctuary",
        description: "A peaceful boat ride scene with various water birds like painted storks nesting on rocky islands.",
        imageUrl: "/assets/ranganathittu_bird_sanctuary_1774717857850.png",
        category: "Nature",
        distance: "30 km from Mandya",
        travelOptions: { bus: "₹30 - ₹70", auto: "₹30 + ₹15/km", taxi: "₹12 - ₹18/km" },
        travelGuide: {
            bestTime: "June to November (Nesting season) or Dec-March.",
            howToVisit: "Bus to Srirangapatna and then auto or taxi.",
            tips: "Take the boat ride for the best bird sightings."
        },
        itinerary: ["Srirangapatna", "Balmuri Falls"],
        mapLink: "https://www.google.com/maps/search/Ranganathittu+Bird+Sanctuary"
    },
    {
        name: "Melukote",
        description: "The Yoga Narasimha Swamy Temple perched on a hilltop with a panoramic view of the town.",
        imageUrl: "/assets/melukote_temple_view_1774717881807.png",
        category: "Temple",
        distance: "36 km from Mandya",
        travelOptions: { bus: "₹40 - ₹90", auto: "₹30 + ₹15/km", taxi: "₹12 - ₹18/km" },
        travelGuide: {
            bestTime: "Winter months (September to March)",
            howToVisit: "Direct KSRTC buses from Mandya bus stand.",
            tips: "Try the Puliyogare (Tamarind Rice) - it's a local delicacy."
        },
        itinerary: ["Thonnur Lake", "Shravanabelagola"],
        mapLink: "https://www.google.com/maps/search/Melukote+Temple"
    }
];

const foodItems = [
    {
        name: "Ragi Mudde with Bassaru",
        description: "The staple health-food of Mandya. Soft finger millet balls served with spicy bassaru (lentil and greens curry).",
        imageUrl: "/assets/food_ragi_mudde.png",
        price: "₹60 - ₹120 (per thali)"
    },
    {
        name: "Authentic Maddur Vada",
        description: "The crispy, onion-flavored snack that made Maddur famous worldwide. Flat, circular, and perfectly spiced.",
        imageUrl: "/assets/food_maddur_vada.png",
        price: "₹15 - ₹30 (per piece)"
    },
    {
        name: "Mysore Pak (Ghee)",
        description: "A rich, buttery sweet made from gram flour, ghee, and sugar—a Mandya favorite for festivals.",
        imageUrl: "/assets/food_mysore_pak.png",
        price: "₹400 - ₹800 (per kg)"
    },
    {
        name: "Bisi Bele Bath",
        description: "Hot lentil rice dish with mixed vegetables, tamarind, and a signature spice blend, topped with ghee.",
        imageUrl: "/assets/food_bisi_bele_bath.png",
        price: "₹80 - ₹150 (per plate)"
    },
    {
        name: "Jolada Rotti",
        description: "Authentic Sorghum flatbread served with stuffed brinjal curry (Ennegayi) and spicy chutney.",
        imageUrl: "/assets/food_jolada_rotti.png",
        price: "₹70 - ₹130 (per plate)"
    },
    {
        name: "Benne Dosa",
        description: "Crispy, golden dosa prepared with generous amounts of fresh butter, served with potato palya.",
        imageUrl: "/assets/food_benne_dosa.png",
        price: "₹50 - ₹100 (per plate)"
    }
];

const events = [
    {
        name: "Srirangapatna Dasara",
        description: "Experience the grandeur of the Dasara procession featuring decorated elephants and local folk performances.",
        date: "Oct 15 - Oct 24",
        location: "Srirangapatna",
        category: "Festival",
        imageUrl: "/assets/event_dasara.png",
        isUpcoming: false // Marking as 'Live' for demonstration
    },
    {
        name: "Vairamudi Brahmotsava",
        description: "The famous diamond crown festival at Melukote attracts thousands for its spiritual and nightly illuminations.",
        date: "March 28 - April 10",
        location: "Melukote",
        category: "Religious",
        imageUrl: "/assets/event_vairamudi.png",
        isUpcoming: true
    },
    {
        name: "Mandya Raitha Mela",
        description: "A celebration of Mandya's agricultural roots featuring the latest in farming and local produce.",
        date: "Nov 5 - Nov 10",
        location: "Mandya City",
        category: "Community",
        imageUrl: "/assets/event_raitha_mela.png",
        isUpcoming: true
    },
    {
        name: "Kaveri Pushkaram",
        description: "A sacred river festival held once in 12 years, drawing devotees for holy dips in the Cauvery.",
        date: "Sept 12 - Sept 23",
        location: "Paschima Vahini",
        category: "Spiritual",
        imageUrl: "/assets/event_kaveri.png",
        isUpcoming: true
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for high-fidelity seeding...");

        await Place.deleteMany({});
        await Food.deleteMany({});
        await Event.deleteMany({});

        await Place.insertMany(places);
        await Food.insertMany(foodItems);
        await Event.insertMany(events);

        console.log("✅ High-Fidelity Database Seeded Successfully!");
        process.exit();
    } catch (err) {
        console.error("❌ High-Fidelity Seeding Error:", err);
        process.exit(1);
    }
};

seedDB();
