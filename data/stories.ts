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
      image: "https://images.unsplash.com/photo-1660067262025-271603ac1283?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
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
    image: "https://images.unsplash.com/photo-1781106784036-8c6a4842a37d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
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
      id: "3",
      name: "Urmila",
      title: "Paharpur se aayi hain",
      subtitle: "Ghutno ke dard ka mila ilaaj",
      image: "/testimonials/urmila_saharanpur_charitable_hospital.png",
      videoUrl:'https://res.cloudinary.com/dwyiwzh2b/video/upload/v1793948231/testimoanial_euvz1r.mp4'
    },
  {
    id: "6",
    name: "Suman",
    title: "Ab chalne-phirne mein pehle se behtar mehsoos hota hai.",
    subtitle: "Hospital mein achhi dekhbhal aur treatment mila.",
    image: "https://images.unsplash.com/photo-1618559850638-2aed8a8e8cdc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
],

// Far Right Card
farRight: {
  id: "7",
  name: "Veer Singh Yadav",
  title: "10 saal se ghutno ke dard se pareshan tha.",
  subtitle: "Treatment ke baad meri daily life mein sudhaar aaya.",
  image: "https://plus.unsplash.com/premium_photo-1691030254390-aa56b22e6a45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
};