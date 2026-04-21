export type Project = {
  name: string;
  slug: string;
  location: string;
  image: string;
  gallery: string[];
  houseFrom: string;
  apartmentFrom: string;
  features: string[];
  summary: string;
  address: string;
  phone: string;
  schedule: string;
};

export const projects: Project[] = [
  {
    name: "Condes Residencial",
    slug: "condes-residencial",
    location: "Cerro Colorado · Arequipa",
    image: "/images/proyecto-condes.jpg",
    gallery: [
      "/images/proyecto-condes.jpg",
      "/images/proyecto-condes.jpg",
      "/images/proyecto-condes.jpg",
    ],
    houseFrom: "187 m²",
    apartmentFrom: "131 m²",
    features: [
      "Servicios completos",
      "Ubicación estratégica",
      "Alta valorización",
      "Diseño moderno",
    ],
    summary:
      "Proyecto diseñado para brindar comodidad, funcionalidad y una excelente proyección de inversión en Arequipa.",
    address: "Av. Villa Hermosa 520, Cerro Colorado, Arequipa",
    phone: "+51 944 573 912",
    schedule: "Lun - Vie: 9:00 a.m. - 6:00 p.m. / Sáb: 9:00 a.m. - 1:00 p.m.",
  },
  {
    name: "Jardines del Sol Residencial",
    slug: "jardines-del-sol",
    location: "Yanahuara · Arequipa",
    image: "/images/proyecto-jardines.jpg",
    gallery: [
      "/images/proyecto-jardines.jpg",
      "/images/proyecto-jardines.jpg",
      "/images/proyecto-jardines.jpg",
    ],
    houseFrom: "121 m²",
    apartmentFrom: "112 m²",
    features: [
      "Servicios completos",
      "Diseño moderno",
      "Zonas funcionales",
      "Buena ubicación",
    ],
    summary:
      "Una propuesta residencial pensada para quienes buscan diseño, tranquilidad y cercanía a zonas estratégicas.",
    address: "Yanahuara, Arequipa",
    phone: "+51 944 573 912",
    schedule: "Lun - Vie: 9:00 a.m. - 6:00 p.m. / Sáb: 9:00 a.m. - 1:00 p.m.",
  },
  {
    name: "Altara Residencial",
    slug: "altara-residencial",
    location: "Cerro Colorado · Arequipa",
    image: "/images/proyecto-altara.jpg",
    gallery: [
      "/images/proyecto-altara.jpg",
      "/images/proyecto-altara.jpg",
      "/images/proyecto-altara.jpg",
    ],
    houseFrom: "120 m²",
    apartmentFrom: "104 m²",
    features: [
      "Servicios completos",
      "Diseño moderno",
      "Buena conectividad",
      "Alta valorización",
    ],
    summary:
      "Proyecto residencial moderno con espacios funcionales y una propuesta visual contemporánea.",
    address: "Cerro Colorado, Arequipa",
    phone: "+51 944 573 912",
    schedule: "Lun - Vie: 9:00 a.m. - 6:00 p.m. / Sáb: 9:00 a.m. - 1:00 p.m.",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}