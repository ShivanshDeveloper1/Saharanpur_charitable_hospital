export interface FooterLink {
  name: string;
  href: string;
}

export const footerData = {
  hospitalInfo: {
    name: "Saharanpur Charitable Hospital and Research Institute",
    address: "Jail Chungi, Saharanpur, Uttar Pradesh 247001",
    landmark: "Near I.P.S Home",
    phone: "+91-8928872030",
    email: "saharanpurcharitablehospital@gmail.com",
    logoUrl: "/saharanpur_charitable_logo.jpg",
  },
  usefulLinks: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Contact Us", href: "/contact" },
    { name: "Doctors", href: "/#doctors-section" },
  ],
  ourServices: [
    { name: "Orthopedics", href: "/services/orthopedics" },
    { name: "Gynecology", href: "/services/gynecology" },
    { name: "Pediatrics", href: "/services/pediatrics" },
    { name: "General Physician", href: "/services/general-physician" },
    { name: "Urology", href: "/services/urology" },
  ],
  newsEvents: [
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ],
  socialLinks: [
    {
      id: "facebook",
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100093504943233# ",
      bgClass: "bg-[#3b5998]",
    },
    {
      id: "youtube",
      name: "YouTube",
      href: "https://youtube.com",
      bgClass: "bg-[#ff0000]",
    },
    {
      id: "instagram",
      name: "Instagram",
      href: "https://www.instagram.com/schari.hospital",
      bgClass: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]",
    },
   
  ],
};