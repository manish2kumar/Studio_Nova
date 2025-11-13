
// Import residential images
import rambhajo1 from "../assets/images/residential/rambhajo1.png";
import rambhajo2 from "../assets/images/residential/rambhajo2.png";
import villa1 from "../assets/images/residential/villa1.png";
import villa2 from "../assets/images/residential/villa2.png";
import modernHouse1 from "../assets/images/residential/modernHouse1.png";
import modernHouse2 from "../assets/images/residential/modernHouse2.png";
import beachHouse1 from "../assets/images/residential/beachHouse1.png";
import beachHouse2 from "../assets/images/residential/beachHouse2.png";

//  Import commercial images
import office1 from "../assets/images/commercial/office1.png";
import office2 from "../assets/images/commercial/office2.png";
import hotel1 from "../assets/images/commercial/hotel1.png";
import hotel2 from "../assets/images/commercial/hotel2.png";
import shoppingMall1 from "../assets/images/commercial/shoppingMall1.png";
import shoppingMall2 from "../assets/images/commercial/shoppingMall2.png";
import restaurant1 from "../assets/images/commercial/restaurant1.png";
import restaurant2 from "../assets/images/commercial/restaurant2.png";

const projectsData = {
  residential: [
    {
      id: "res-1",
      name: "Rambhajo Residence",
      location: "Jaipur, India",
      coverImage: rambhajo1,
      description:
        "A luxurious residence featuring modern Rajasthani architecture and open courtyards.",
      gallery: [rambhajo1, rambhajo2],
    },
    {
      id: "res-2",
      name: "Urban Villa",
      location: "Pune, India",
      coverImage: villa1,
      description:
        "Contemporary villa design blending natural light and clean lines.",
      gallery: [villa1, villa2],
    },
    {
      id: "res-3",
      name: "Modern House",
      location: "Bangalore, India",
      coverImage: modernHouse1,
      description:
        "Sleek modern design with an emphasis on minimalism and open space.",
      gallery: [modernHouse1, modernHouse2],
    },
    {
      id: "res-4",
      name: "Beach House",
      location: "Goa, India",
      coverImage: beachHouse1,
      description:
        "A stunning beachside house designed for relaxation with an ocean view.",
      gallery: [beachHouse1, beachHouse2],
    },
    // ... add up to 8
  ],

  commercial: [
    {
      id: "com-1",
      name: "Corporate Office",
      location: "Mumbai, India",
      coverImage: office1,
      description:
        "Elegant workspace focusing on comfort and modern design principles.",
      gallery: [office1, office2],
    },
    {
      id: "com-2",
      name: "Boutique Hotel",
      location: "Delhi, India",
      coverImage: hotel1,
      description:
        "Premium retail interior crafted for immersive brand experiences.",
      gallery: [hotel1, hotel2],
    },
    {
      id: "com-3",
      name: "Shopping Mall",
      location: "Chennai, India",
      coverImage: shoppingMall1,
      description:
        "A sprawling shopping center with modern design and diverse retail spaces.",
      gallery: [shoppingMall1, shoppingMall2],
    },
    {
      id: "com-4",
      name: "Luxury Restaurant",
      location: "Hyderabad, India",
      coverImage: restaurant1,
      description:
        "A fine dining restaurant with a contemporary ambiance and luxury interior.",
      gallery: [restaurant1, restaurant2],
    },
    // ... add up to 8
  ],
};

export default projectsData;
