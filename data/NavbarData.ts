export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export const navData: NavItem[] = [
 
 {
  label: "Specialties",
  href: "/services",
  children: [
    {
      label: "Orthopaedics",
      href: "/services/Orthopaedics",
    },
    {
      label: "Gynaecology",
      href: "/services/gynaecology",
    },
    {
      label: "Paediatrics",
      href: "/services/Paediatrics",
    },
    {
      label: "General Medicine",
      href: "/services/general-physician",
    },
    {
      label: "General Surgery",
      href: "/services/general-surgery",
    }
  ],
},
  {
    label: 'Jobs',
    href: '/jobs',
  },
   {
    label: 'Contact',
    href: '/contact',
  },
{
    label: 'Doctors',
    href: '/#doctors-section', // Smooth scrolls to section ID
    children: [
      // Populated dynamically from data/doctors.ts in Navbar and MobileMenu
    ]
  },
     {
    label: 'Blog',
    href: '/blog',
  },
   {
    label: 'About Us',
    href: '/about-us',
  },
];