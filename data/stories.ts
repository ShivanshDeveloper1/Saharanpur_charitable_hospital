// data/stories.ts
// data/stories.ts
export interface Story {
  id: string;
  name: string;
  title: string;
  subtitle?: string;
  image: string; // Unsplash image or thumbnail
  videoUrl?: string; // Add your video path here later
}




export const STORIES_DATA = {
  // Far Left Card
  farLeft: {
      id: "2",
      name: "Simran",
      title: "",
      subtitle: "Dehradun se Saharanpur aakar mila behtar ilaaj",
      image: "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796795757/14_ofriul.jpg",
    },

  // Left Column (Stacked)
  leftColumn: [
  {
    id: "1",
    name: "Chirag Rathi",
    // title: "A Successful Orthopedic Surgery Case",
    subtitle: "A Successful Orthopedic Surgery Case",
    image: "/testimonials/samarthya_sir_testimonial.jpeg",
    videoUrl:'https://res.cloudinary.com/dwyiwzh2b/video/upload/v1794558840/posting_fmryjw.mp4'
  },
    {
    id: "5",
    name: "Mohammad Dilshad",
    title: "Mere ghutno ke dard mein kaafi pareshani thi.",
    subtitle: "Treatment ke baad mujhe kaafi rahat mili.",
    image: "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796795853/18_eft7rh.jpg",
  },
  ],

  // Featured Center Card
  centerFeatured: {
    id: "4",
    name: "Dr. Saamarthya Gupta",
    title: "Orthopedic Doctor",
      subtitle: "Ghutno ki har pareshani ke ilaaj ke liye Dr. Saamarthya Gupta se milein",
    image: "/doctors/samarthya_gupta_orthopedic_surgen.jpeg",
     videoUrl:'https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796126320/saamarthya_upload_czrvde.mp4'
  },

  // Right Column (Stacked)
rightColumn: [
  {
    id: "6",
    name: "Rajeshna Yadav",
    title: "Saharanpur Mein Ense Behtar Doctor Nahi Mila!",
    subtitle: "Hospital mein achhi dekhbhal aur treatment mila.",
    image: "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796795388/saamarthya_gupta_patient_testimonial-Cover_bjbbao.jpg",
    videoUrl:'https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796795172/saamarthya_gupta_patient_testimonial_nxbgql.mp4'
  },
  {
      id: "3",
      name: "Urmila",
      title: "Paharpur se aayi hain",
      subtitle: "Ghutno ke dard ka mila ilaaj",
      image: "/testimonials/urmila_saharanpur_charitable_hospital.png",
      videoUrl:'https://res.cloudinary.com/dwyiwzh2b/video/upload/v1793948231/testimoanial_euvz1r.mp4'
    },
],


// Far Right Card
farRight: {
  id: "7",
  name: "Sumitra Yadav",
  title: "Ab chalne-phirne mein pehle se behtar mehsoos hota hai.",
  subtitle: "Treatment ke baad meri daily life mein sudhaar aaya.",
  image: "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1796796195/30_aemo8w.jpg",
},
};