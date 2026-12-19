// data/stories.ts
export interface Story {
  id: string;
  name: string;
  title: string;
  subtitle?: string;
  role?: "patient" | "doctor";
  altText?: string;
  image: string;
  videoUrl?: string;
}

export const STORIES_DATA = {
  // Far Left Card
  farLeft: {
    id: "2",
    name: "Simran",
    role: "patient" as const,
    title: "Dehradun se Saharanpur aakar mila behtar ilaaj",
    subtitle: "Patient from Dehradun — Saharanpur Charitable Hospital",
    altText:
      "Patient story photo of Simran — Dehradun se Saharanpur aakar mila behtar ilaaj at Saharanpur Charitable Hospital",
    image:
      "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796795757/14_ofriul.jpg",
  },

  // Left Column (Stacked)
  leftColumn: [
    {
      id: "1",
      name: "Chirag Rathi",
      role: "patient" as const,
      title: "A Successful Orthopedic Surgery Case",
      subtitle: "Orthopedic surgery patient testimonial, Saharanpur",
      altText:
        "Patient story photo of Chirag Rathi — A Successful Orthopedic Surgery Case at Saharanpur Charitable Hospital",
      image: "/testimonials/samarthya_sir_testimonial.jpeg",
      videoUrl:
        "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1794558840/posting_fmryjw.mp4",
    },
    {
      id: "5",
      name: "Mohammad Dilshad",
      role: "patient" as const,
      title: "Mere ghutno ke dard mein kaafi pareshani thi.",
      subtitle: "Treatment ke baad mujhe kaafi rahat mili.",
      altText:
        "Patient story photo of Mohammad Dilshad — knee pain treatment at Saharanpur Charitable Hospital",
      image:
        "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796795853/18_eft7rh.jpg",
    },
  ],

  // Featured Center Card
  centerFeatured: {
    id: "4",
    name: "Dr. Saamarthya Gupta",
    role: "doctor" as const,
    title: "Orthopedic Doctor",
    subtitle:
      "Ghutno ki har pareshani ke ilaaj ke liye Dr. Saamarthya Gupta se milein",
    altText:
      "Dr. Saamarthya Gupta, Orthopedic and Joint Replacement Surgeon at Saharanpur Charitable Hospital",
    image: "/doctors/samarthya_gupta_orthopaedic_surgeon.jpeg",
    videoUrl:
      "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796126320/saamarthya_upload_czrvde.mp4",
  },

  // Right Column (Stacked)
  rightColumn: [
    {
      id: "6",
      name: "Rajeshna Yadav",
      role: "patient" as const,
      title: "Saharanpur Mein Ense Behtar Doctor Nahi Mila!",
      subtitle: "Hospital mein achhi dekhbhal aur treatment mila.",
      altText:
        "Patient story photo of Rajeshna Yadav — Saharanpur Mein Ense Behtar Doctor Nahi Mila at Saharanpur Charitable Hospital",
      image:
        "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796795388/saamarthya_gupta_patient_testimonial-Cover_bjbbao.jpg",
      videoUrl:
        "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796795172/saamarthya_gupta_patient_testimonial_nxbgql.mp4",
    },
    {
      id: "3",
      name: "Urmila",
      role: "patient" as const,
      title: "Paharpur se aayi hain",
      subtitle: "Ghutno ke dard ka mila ilaaj",
      altText:
        "Patient story photo of Urmila from Paharpur — knee pain treatment at Saharanpur Charitable Hospital",
      image: "/testimonials/urmila_saharanpur_charitable_hospital.png",
      videoUrl:
        "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1793948231/testimoanial_euvz1r.mp4",
    },
  ],

  // Far Right Card
  farRight: {
    id: "7",
    name: "Sumitra Yadav",
    role: "patient" as const,
    title: "Ab chalne-phirne mein pehle se behtar mehsoos hota hai.",
    subtitle: "Treatment ke baad meri daily life mein sudhaar aaya.",
    altText:
      "Patient story photo of Sumitra Yadav — mobility improvement after orthopedic treatment at Saharanpur Charitable Hospital",
    image:
      "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796796195/30_aemo8w.jpg",
  },
};