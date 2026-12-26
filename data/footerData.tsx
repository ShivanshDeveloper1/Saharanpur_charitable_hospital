export interface FooterLink {
  name: string;
  href: string;
}

export const footerData = {
  hospitalInfo: {
    name: "Saharanpur Charitable Hospital and Research Institute",
     shortName: "SCHARI",
    address: "Jail Chungi, Dehradun Road, opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh 247001",
    phone: "+91-8928872030",
    email: "saharanpurcharitablehospital@gmail.com",
    logoUrl: "/saharanpur_charitable_logo.jpg",
      geo: { lat: 29.9651914, lng: 77.5644512 },
  },
  openingHours: {
      weekdays: "24/7",
      saturday: "24/7", 
      sunday: "24/7",
      emergency: "24/7"
    },
      establishedYear: 2024, // Add actual year
    certifications: ["NABH"], // Add actual

  usefulLinks: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Contact Us", href: "/contact" },
    { name: "Doctors", href: "/#doctors-section" },
     { name: "Book Appointment", href: "/book-appointment" }, // NEW
   
    { name: "Jobs", href: "/jobs" }, // NEW
  ],
  ourServices: [
    { name: "Orthopaedics", href: "/services/Orthopaedics" },
    { name: "Gynaecology", href: "/services/gynaecology" },
    { name: "Paediatrics", href: "/services/Paediatrics" },
    { name: "General Medicine", href: "/services/general-physician" },
    { name: "General Surgery", href: "/services/general-surgery" },
    
  ],
  newsEvents: [
    { name: "Blog", href: "/blog" },
   
  ],
  socialLinks: [
    {
      id: "facebook",
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100093504943233# ",
      bgClass: "bg-[#3b5998]",
    },
   
    {
      id: "instagram",
      name: "Instagram",
      href: "https://www.instagram.com/schari.hospital",
      bgClass: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]",
    },
   
  ],
   trustSignals: {
    googleRating: 4.9,
    googleReviews: 1500,
    patientsTreated: "2,000+",
    yearsExperience: "4+",
    doctorsCount: "10+",
  }
};