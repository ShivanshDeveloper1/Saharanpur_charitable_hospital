
import { Bone, User, Baby, Stethoscope, Activity } from 'lucide-react';

export interface ProblemContent {
  heading: string;
  body: string;
}

export interface ProblemFaq {
  question: string;
  answer: string;
}

export interface ProblemItem {
  id: string;
  slug: string;
  track: string;
  title: string;
  description: string;
  metaDescription?: string;
  img: string;
  keywords?: string[];
  symptoms?: string[];
  content?: ProblemContent[];
  faqs?: ProblemFaq[];
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  discount: string;
  icon?: any;
  images: string[];
  tags: string[];
  keywords?: string[];
  hindiSummary?: string;
  metaDescription?: string;
  doctorSlug?: string;
  doctor: {
    name: string;
    title: string;
    qualification: string;
    experience: string;
    philosophy: string;
    image: string;
    badge: string;
    url:string;
  };
  problems: ProblemItem[];
  why?: {
    title: string;
    subtitle: string;
    points: string[];
  };
  steps?: {
    title: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  testimonials?: {
    name: string;
    rating: number;
    text: string;
    location: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export type Problem = ProblemItem;
export type Service = ServiceItem;

export const servicesData: ServiceItem[] = [
{
    id: 1,
    slug: "orthopedics",
    title: "Orthopedics",
    subtitle: "Advanced Orthopedic Care",
    keywords: [
      "orthopedic hospital in Saharanpur",
      "orthopedic hospital in Saharanpur Uttar Pradesh",
      "orthopedic hospital in Saharanpur 247001",
      "orthopedic hospital near me",
      "best orthopedic hospital in Saharanpur",
      "orthopedic department in Saharanpur",
      "bone and joint hospital Saharanpur",
      "orthopedic care in Saharanpur",
      "orthopedic treatment near me Saharanpur",
      "SCHARI orthopedic department",
      "Saharanpur Charitable Hospital orthopedics",
    ],
    doctorSlug: "dr-saamarthya-gupta", 
    description:
      "Looking for an orthopedic hospital in Saharanpur? Explore joint, sports injury, fracture and back care at Saharanpur Charitable Hospital.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के ऑर्थोपेडिक्स विभाग में घुटने व कूल्हे के दर्द, लिगामेंट चोट (ACL/PCL), फ्रैक्चर, स्पोर्ट्स इंजरी और कमर दर्द का परामर्श उपलब्ध है। पहली OPD फीस ₹100 और 1 वर्ष के भीतर फॉलो-अप ₹50 है (OPD समय: सुबह 11:00–2:00 और शाम 6:00–9:00)।",
    discount: "₹100 First Visit",
    images: [
      "/services/saharanpur_charitable_hospital_orthopedic_department.jpg",
      "/services/orthopedic_service_saharanpur_charitable_hospital.jpg"
      // "https://images.unsplash.com/photo-1624716472114-a7c5f18ac832?q=80&w=1172&auto=format&fit=crop",
    ],
    tags: ["Joint Replacement", "Arthroscopy", "Spine Care"],
    doctor: {
      name: "Dr. Saamarthya Gupta",
      title: "Senior Consultant Surgeon & Chief Surgeon at Saharanpur Charitable Hospital and Research Institute",
      qualification: "MBBS, MS, FIJR (Fellowship in Joint Replacement), Gold Medallist",
      experience: "10+ years of surgical experience",
      philosophy:
        "Orthopedic assessment and treatment options depend on the diagnosis, examination, and individual needs.",
      image: "/doctors/samarthya_gupta_orthopedic_surgen.jpeg",
      badge: "CHIEF SURGEON",
      url: "/doctor/dr-saamarthya-gupta", 
    },
  problems: [
  {
    id: "01",
    slug: "knee-pain-arthritis",
    track: "Reconstructive",
    keywords: [
  "knee pain treatment in Saharanpur",
  "knee arthritis treatment Saharanpur",
  "knee pain doctor Saharanpur",
  "ghutne ka dard treatment Saharanpur",
  "knee pain while walking in Saharanpur",
  "knee pain treatment near me Saharanpur",
  
],
    title: "Knee Pain & Arthritis",
    description:
      "Ghutne mein dard, soojan, ya seedhiyan chadhne mein dikkat? Saharanpur mein knee pain ke liye assessment book karein. Treatment ka faisla jaanch aur dard ke kaaran par depend karta hai.",
    img: "/services/kneePain_saharanpur_charitable_hospital.png",
    symptoms: [
      "Pain while walking or climbing stairs",
      "Stiffness after sitting or resting",
      "Swelling around the knee",
      "Reduced flexibility",
      "Difficulty bending or straightening the leg",
    ],
    content: [
      {
        heading: "What Is Knee Pain and Arthritis?",
        body: "Knee pain can develop due to an injury, overuse, inflammation, or age-related changes in the joint. Knee osteoarthritis occurs when the protective cartilage gradually wears down, causing pain, stiffness, swelling, and difficulty with everyday activities. If knee pain is affecting your ability to walk, climb stairs, or sleep comfortably, an orthopedic assessment can help identify the cause.",
      },
      {
        heading: "Common Causes of Knee Pain",
        body: "Common causes include knee osteoarthritis, ligament injuries, meniscus tears, tendon problems, previous injuries, and repetitive strain. The right treatment depends on what is causing your pain, your activity level, and the extent of joint damage.",
      },
      {
        heading: "Symptoms You Should Not Ignore",
        body: "Persistent knee pain, recurring swelling, stiffness after resting, difficulty standing up, or reduced walking ability may indicate a condition that needs medical evaluation. Sudden severe pain, a hot or red joint, fever, major swelling after an injury, or inability to bear weight requires prompt medical assessment.",
      },
      {
        heading: "How Is Knee Arthritis Diagnosed?",
        body: "An orthopedic doctor may review your symptoms, medical history, walking pattern, and knee movement. X-rays may be recommended to assess arthritis and joint damage, while other imaging tests may be considered when an injury or soft-tissue problem is suspected. Diagnosis helps determine which treatment options are appropriate for you.",
      },
      {
        heading: "Knee Pain and Arthritis Treatment Options",
        body: "Treatment may include activity modification, prescribed medication, physiotherapy, appropriate exercises, or selected injections when clinically suitable. For advanced knee arthritis that continues to cause significant pain and restrict daily activities despite appropriate non-surgical treatment, knee replacement surgery may be considered. Surgery is not necessary for every patient, and the decision should follow an individual orthopedic evaluation.",
      },
      {
        heading: "When Should You Consult a Knee Pain Specialist?",
        body: "Consider consulting an orthopedic specialist if knee pain keeps returning, walking becomes difficult, swelling persists, or medication and home care are not providing adequate relief. Dr. Saamarthya Gupta can assess knee pain and arthritis concerns at SCHARI in Saharanpur and discuss suitable next steps.",
      },
  
{
  heading: "How to Choose a Knee Specialist in Saharanpur",
  body: "Ask the doctor to explain the likely cause of your knee pain, any test results, and the available treatment options. Bring previous X-rays or MRI reports so they can be reviewed during your appointment."
}
    ],
    faqs: [
      {
        question: "Which doctor should I consult for severe knee pain in Saharanpur?",
        answer:
          "An orthopedic specialist can assess persistent or severe knee pain, identify its likely cause, and discuss suitable treatment options. You can book an orthopedic consultation at SCHARI in Saharanpur for an individual evaluation.",
      },
      {
        question: "Can knee arthritis be treated without surgery?",
        answer:
          "Yes. Depending on the severity of arthritis, treatment may include physiotherapy, appropriate exercises, activity modification, and medication prescribed by a doctor. Knee replacement may be considered when advanced arthritis causes significant disability despite suitable non-surgical care.",
      },
      {
        question: "When should I consider knee replacement surgery?",
        answer:
          "Knee replacement may be considered when advanced joint damage causes persistent pain and limits walking, sleep, or everyday activities despite appropriate non-surgical treatment. An orthopedic specialist can assess whether it is suitable for you.",
      },
      {
        question: "What is the cost of knee replacement surgery in Saharanpur?",
        answer:
          "The cost depends on the type of procedure, implants, hospital stay, investigations, and individual medical needs. Contact SCHARI directly for current pricing and an estimate based on your evaluation.",
      },
      {
        question: "Can I consult an orthopedic doctor if knee pain has lasted for years?",
        answer:
          "Yes. Long-standing knee pain should be evaluated to identify the cause and assess available treatments. Bring any previous X-rays, MRI scans, prescriptions, or medical reports to your consultation if available.",
      },
    ],
  },


  {
    id: "02",
    slug: "ligament-tears",
    track: "Sports Injury",
    title: "Ligament Tears (ACL/PCL)",
    keywords: [
  "ACL tear treatment Saharanpur",
  "PCL tear treatment Saharanpur",
  "ACL and PCL ligament injury assessment Saharanpur",
  "ACL reconstruction consultation Saharanpur",
],
    description:
      "Learn about ACL and PCL injury assessment and treatment options in Saharanpur. The right plan depends on the injury, examination findings, and activity needs.",
    img: "https://images.unsplash.com/photo-1597764690523-15bea4c581c9?q=80&w=1000&auto=format&fit=crop",
    symptoms: [
      "A popping sound at the time of injury",
      "Rapid swelling within the first few hours",
      "Knee feeling unstable or giving way",
      "Difficulty putting full weight on the leg",
      "Limited range of motion",
    ],
    content: [
      {
        heading: "What Are ACL and PCL Ligament Tears?",
        body: "The anterior cruciate ligament (ACL) and posterior cruciate ligament (PCL) help stabilise the knee. These ligaments can be injured during sports, sudden changes of direction, falls, or road accidents. A tear may cause pain, swelling, restricted movement, or a feeling that the knee cannot support your weight.",
      },
      {
        heading: "Common Causes and Symptoms of Ligament Injuries",
        body: "ACL and PCL injuries may occur during pivoting movements, sudden stops, direct impact, or twisting injuries. Symptoms can include a popping sensation, rapid swelling, difficulty bending the knee, and instability while walking or playing sports. A suspected ligament tear should be assessed rather than diagnosed from symptoms alone.",
      },
      {
        heading: "How Is an ACL or PCL Tear Diagnosed?",
        body: "An orthopedic specialist may examine knee stability, movement, swelling, and the circumstances of the injury. X-rays may help identify associated bone injuries, while an MRI may be recommended to assess ligament damage and other structures such as the meniscus. The examination and imaging findings help guide the treatment plan.",
      },
      {
        heading: "ACL and PCL Tear Treatment Options",
        body: "Treatment depends on the ligament involved, the severity of the tear, knee stability, associated injuries, and your activity goals. Some injuries can be managed with rehabilitation, strengthening exercises, activity modification, and a brace when appropriate. Selected patients, particularly those with significant instability or combined injuries, may be considered for ligament reconstruction surgery.",
      },
      {
        heading: "What Is Arthroscopic Ligament Reconstruction?",
        body: "Arthroscopic ligament reconstruction is a surgical option in which a surgeon uses small incisions and a camera to help treat certain knee injuries. When reconstruction is indicated, a graft may be used to restore stability. The procedure, recovery timeline, and expected results vary by injury and patient. Surgery is followed by a structured rehabilitation programme.",
      },
      {
        heading: "When Should You Consult an ACL or PCL Specialist?",
        body: "Seek an orthopedic assessment if your knee gives way, remains swollen after an injury, feels unstable, or prevents you from returning to normal activities. Dr. Saamarthya Gupta can assess a suspected ACL or PCL injury at SCHARI in Saharanpur and discuss appropriate options.",
      },
    ],
    faqs: [
      {
        question: "Which doctor should I consult for an ACL tear in Saharanpur?",
        answer:
          "An orthopedic specialist experienced in knee and sports injuries can assess a suspected ACL tear. At SCHARI in Saharanpur, you can request a consultation to discuss your symptoms, examination, imaging, and treatment options.",
      },
      {
        question: "Does every ACL tear require surgery?",
        answer:
          "No. Some ACL injuries can be managed without surgery using rehabilitation and activity modification. Reconstruction may be considered for significant instability, associated injuries, or when the patient's activity goals make it appropriate.",
      },
      {
        question: "How much does ACL reconstruction surgery cost?",
        answer:
          "The cost varies with the procedure, graft and fixation materials, investigations, hospital stay, and rehabilitation requirements. Contact SCHARI for current pricing and a patient-specific estimate.",
      },
      {
        question: "How long does recovery from ACL reconstruction take?",
        answer:
          "Recovery commonly takes several months and may take around 9–12 months or longer before return to demanding pivoting sports. Progress depends on healing, strength, knee stability, and rehabilitation milestones; return to sport should be cleared by the treating team.",
      },
      {
        question: "Can I walk with a torn ACL?",
        answer:
          "Some people can walk with an ACL tear, while others experience pain, swelling, or instability. Being able to walk does not rule out a serious injury. An orthopedic assessment can help determine the extent of damage.",
      },
    ],
  },

  {
  id: "03",
  slug: "sports-injury-arthritis-saharanpur",
  track: "Sports Medicine & Joint Care",
  keywords: [
    "sports injury treatment Saharanpur",
    "sports injury assessment Saharanpur",
    "sports injury treatment near me Saharanpur",
    "sports injury doctor Saharanpur",
    "khel ki chot ka ilaaj Saharanpur",
    "joint injury after sports or exercise Saharanpur",
    "knee sports injury assessment Saharanpur",
    "shoulder sports injury treatment Saharanpur",
    "ankle sprain treatment Saharanpur",
    "return to sport after injury Saharanpur",
    "sports injury care in Saharanpur",
  ],
  title: "Sports Injury",
  description:
    "Khel ke dauran ya exercise ke baad joint pain, soojan, ya instability ho rahi hai? Dr. Saamarthya Gupta can assess the injury at SCHARI in Saharanpur and discuss suitable next steps.",
  img: "/services/dr-saamarthya-gupta-best-orthopedic-doctor-sports-injury-specialist-saharanpur.jpg",
  symptoms: [
    "Pain or swelling after a sports, gym, or running injury",
    "Knee giving way, locking, or feeling unstable",
    "Shoulder pain while lifting or throwing",
    "Ankle that keeps rolling or stays weak after a sprain",
    "Joint stiffness that gets worse in the morning or after activity",
    "Difficulty returning to your sport or daily routine",
  ],
  content: [
    {
      heading: "Sports Injury Assessment in Saharanpur",
      body: "Sports injuries and joint arthritis can affect school and college players, gym-goers, runners, cricketers, and people with physically demanding routines. A sprain, ligament tear, or meniscus injury can cause pain and limit activity. Dr. Saamarthya Gupta can assess the injury at SCHARI in Saharanpur and discuss options based on your condition and activity goals.",
    },
    {
      heading: "Common Sports Injuries",
      body: "Problems that may need assessment include ACL and meniscus tears, ankle ligament sprains, shoulder injuries, hamstring strains, tennis or golfer's elbow, and stress injuries from repeated activity. Treatment options depend on the diagnosis and may include non-surgical care or a procedure when indicated.",
    },
    {
      heading: "What to Do in the First Few Days",
      body: "For a fresh injury, rest the joint, apply ice in short sessions, use gentle compression, and keep the limb raised when possible. Avoid forcing movement through sharp pain, and do not take painkillers without medical advice. If you cannot bear weight, the joint looks deformed, it is very swollen, or you feel a pop with instant instability, get it checked the same day.",
    },
    {
      heading: "How Sports Injuries Are Diagnosed",
      body: "Dr. Saamarthya Gupta may review how the injury happened, your symptoms, and your sporting or daily activity, then examine the affected joint. X-rays or MRI may be considered depending on the suspected injury. Bring previous scans, prescriptions, or medical reports if you have them.",
    },
    {
      heading: "Treatment Options at SCHARI",
      body: "Treatment depends on the injury and examination findings. Options may include activity modification, prescribed medicines, physiotherapy, or a procedure when clinically appropriate. Surgery is not needed for every injury; discuss the potential benefits and risks with the treating surgeon.",
    },
    {
      heading: "Recovery and Returning to Sport",
      body: "Recovery depends on the injury, your age, fitness level, and rehabilitation plan. Physiotherapy may focus on restoring range of motion, strength, and balance. Ask your treating clinician when to resume training and how to increase activity safely.",
    },
    {
      heading: "When Should You See a Sports Injury Doctor?",
      body: "Consider an assessment if pain persists, swelling returns, the joint feels unstable, or the injury keeps you from your usual activities. Seek prompt medical care for severe pain, numbness, fever with a hot swollen joint, or inability to walk. You can request an appointment with Dr. Saamarthya Gupta at SCHARI in Saharanpur.",
    },
    {
      heading: "How to Choose a Sports Injury Doctor in Saharanpur",
      body: "When choosing a sports injury doctor, ask how the injury will be assessed, what the examination or imaging shows, and which treatment options are appropriate. Bring previous reports and ask about follow-up and rehabilitation before deciding on a treatment plan.",
    },
  ],
  faqs: [
    {
      question: "Which doctor should I see for a sports injury in Saharanpur?",
      answer:
        "An orthopedic specialist is the right doctor to assess sports injuries such as ligament tears, meniscus injuries, and shoulder problems. You can book a consultation at SCHARI in Saharanpur for a full evaluation.",
    },
    {
      question: "Can a sports injury be treated without surgery?",
      answer:
        "Many sports injuries improve with rest, physiotherapy, strengthening exercises, and medication prescribed by a doctor. Surgery is considered only when non-surgical treatment does not give adequate function or stability.",
    },
    {
      question: "What is arthroscopy and is it safe?",
      answer:
        "Arthroscopy is a keyhole procedure where a small camera and instruments are used to examine and treat a joint through tiny incisions. Whether it is suitable for you depends on your diagnosis, and your orthopedic doctor will explain the risks and benefits before any decision.",
    },
    {
      question: "How long does it take to return to sports after an injury?",
      answer:
        "Recovery time varies with the type of injury, the treatment chosen, and how consistently you follow rehabilitation. Your doctor will give you a step-by-step plan rather than a fixed date.",
    },
    {
      question: "Can arthritis develop after a sports injury?",
      answer:
        "Yes. Some injuries to cartilage or ligaments can increase the risk of arthritis over time. Early evaluation and proper rehabilitation can help reduce this risk and protect the joint.",
    },
    {
      question: "What should I bring to my first consultation?",
      answer:
        "Bring any X-rays, MRI scans, previous prescriptions, and medical reports, along with a short note about when the injury happened and what activity caused it.",
    },
  ],
},





  {
    id: "04",
    slug: "chronic-back-pain",
    track: "Spine Health",
    title: "Chronic Back Pain",
    keywords: [
  "back pain treatment Saharanpur",
  "lower back pain doctor Saharanpur",
  "chronic back pain treatment Saharanpur",
  "slipped disc assessment Saharanpur",
  "back pain treatment near me Saharanpur",
],
    description:
      "Assessment and personalized treatment options for persistent back pain, disc problems, and spinal conditions.",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop",
    symptoms: [
      "Lower back pain lasting more than a few weeks",
      "Pain radiating down the leg",
      "Numbness or tingling in the feet",
      "Pain that worsens after sitting or standing for long periods",
      "Weakness in the leg",
    ],
    content: [
      {
        heading: "What Is Chronic Back Pain?",
        body: "Chronic back pain is pain that persists or repeatedly returns over an extended period. It may arise from muscle strain, disc problems, age-related spinal changes, arthritis, or nerve compression. When back pain affects sleep, work, walking, or everyday activities, a medical assessment can help identify the cause and guide treatment.",
      },
      {
        heading: "Common Causes of Persistent Back Pain",
        body: "Possible causes include muscle and ligament strain, a herniated disc, spinal stenosis, degenerative changes, and irritation or compression of spinal nerves. Pain that travels from the back into the buttock or leg may be associated with nerve irritation, but an examination is needed to establish the likely cause.",
      },
      {
        heading: "Warning Signs That Need Medical Attention",
        body: "Persistent pain, recurring episodes, tingling, numbness, or pain radiating into the leg should be assessed when symptoms continue or worsen. New bladder or bowel control problems, numbness around the groin or saddle area, or rapidly worsening leg weakness require emergency medical assessment. Do not delay care if these symptoms develop.",
      },
      {
        heading: "How Is Chronic Back Pain Diagnosed?",
        body: "A doctor may review your medical history, pain pattern, mobility, muscle strength, sensation, and reflexes. Imaging such as an X-ray or MRI may be recommended when clinically indicated, particularly when nerve compression, a significant injury, or another specific spinal condition is suspected. Not every patient with back pain needs imaging.",
      },
      {
        heading: "Back Pain Treatment Without and With Surgery",
        body: "Treatment may include guided exercises, physiotherapy, changes to daily activities, and medication prescribed according to your condition. Selected patients may benefit from other interventions after specialist evaluation. Surgery may be considered for particular spinal conditions when symptoms, examination, imaging findings, and response to non-surgical treatment support it. The appropriate option depends on the diagnosis rather than pain duration alone.",
      },
      {
        heading: "When Should You Consult a Back Pain Specialist?",
        body: "Consider a consultation if back pain lasts for several weeks, repeatedly returns, travels down your leg, or interferes with walking, work, or sleep. If you are searching for an orthopedic doctor for chronic back pain or a slipped disc consultation in Saharanpur, SCHARI can help you arrange an assessment to discuss the possible cause and appropriate next steps.",
      },
    ],
    faqs: [
      {
        question: "Which doctor should I consult for chronic back pain in Saharanpur?",
        answer:
          "A doctor experienced in musculoskeletal and spinal conditions can evaluate persistent back pain and determine whether further specialist care is needed. You can book an orthopedic consultation at SCHARI in Saharanpur to discuss your symptoms and treatment options.",
      },
      {
        question: "Can a slipped disc be treated without surgery?",
        answer:
          "Many herniated discs improve with appropriate non-surgical care, which may include activity modification, physiotherapy, and prescribed medication. Surgery may be considered for selected patients with persistent disabling symptoms or significant neurological problems.",
      },
      {
        question: "When is back pain serious enough to see a doctor?",
        answer:
          "Seek medical evaluation for persistent or worsening pain, pain spreading down a leg, or numbness and weakness. New bladder or bowel problems, saddle-area numbness, or rapidly worsening weakness require emergency assessment.",
      },
      {
        question: "Do I need an MRI for back pain?",
        answer:
          "Not always. An MRI may be recommended when the examination suggests nerve compression or another condition that requires further investigation. Your doctor can determine whether imaging is appropriate.",
      },
      {
        question: "What is the cost of back pain treatment in Saharanpur?",
        answer:
          "Costs depend on the cause of the pain and whether treatment involves consultation, investigations, physiotherapy, medication, procedures, or surgery. Contact SCHARI for current charges and an estimate based on your needs.",
      },
    ],
  },

  {
    id: "05",
    slug: "hip-shoulder-pain",
    track: "Joint Care",
    title: "Hip & Shoulder Joint Pain",
    keywords: [
  "hip pain treatment Saharanpur",
  "hip pain doctor Saharanpur",
  "shoulder pain treatment Saharanpur",
  "frozen shoulder assessment Saharanpur",
  "hip and shoulder pain treatment near me Saharanpur",
],
    description:
      "Diagnosis and treatment options for persistent hip pain, shoulder pain, stiffness, and joint movement problems.",
    img: "https://images.unsplash.com/photo-1624716472114-a7c5f18ac832?q=80&w=1172&auto=format&fit=crop",
    symptoms: [
      "Pain in the groin, hip, or buttock",
      "Shoulder pain when lifting the arm",
      "Night pain that disturbs sleep",
      "Stiffness that limits daily tasks",
      "Clicking, catching, or locking sensation",
    ],
    content: [
      {
        heading: "What Causes Hip and Shoulder Joint Pain?",
        body: "Hip and shoulder pain can affect walking, lifting, dressing, sleeping, and other daily activities. Hip pain may be associated with osteoarthritis, tendon problems, or other joint conditions. Shoulder pain may arise from rotator cuff problems, frozen shoulder, bursitis, or repetitive strain. An accurate diagnosis helps determine the most suitable treatment.",
      },
      {
        heading: "Symptoms That May Indicate a Joint Problem",
        body: "Hip problems may cause groin pain, stiffness, discomfort while walking, or difficulty putting on shoes and socks. Shoulder conditions may cause pain when raising the arm, restricted movement, weakness, or discomfort at night. Persistent symptoms or a progressive loss of movement should be assessed by a medical professional.",
      },
      {
        heading: "How Are Hip and Shoulder Conditions Diagnosed?",
        body: "An orthopedic specialist may ask about the location and duration of pain, examine joint movement and strength, and review your medical history. X-rays may help identify arthritis or bone changes, while ultrasound or MRI may be considered when tendon, ligament, or other soft-tissue problems are suspected.",
      },
      {
        heading: "Non-Surgical Treatment for Hip and Shoulder Pain",
        body: "Depending on the diagnosis, treatment may include physiotherapy, guided exercises, activity modification, and medication prescribed by a doctor. Selected patients may be considered for injections when appropriate. Treatment is individualized, and not every joint condition requires surgery.",
      },
      {
        heading: "When Are Arthroscopy or Joint Replacement Considered?",
        body: "Arthroscopy may be suitable for certain joint conditions, depending on the structure affected and the expected benefit. Joint replacement may be considered when advanced arthritis causes substantial pain and functional limitations despite appropriate non-surgical treatment. Your orthopedic specialist can explain the potential benefits, risks, alternatives, and recovery requirements for your specific condition.",
      },
      {
        heading: "When Should You Consult a Hip or Shoulder Specialist?",
        body: "Consider an orthopedic consultation if joint pain persists, repeatedly disturbs sleep, limits walking or arm movement, or fails to improve with appropriate initial care. If you are looking for a hip pain or shoulder pain doctor in Saharanpur, SCHARI can help arrange an orthopedic evaluation to identify the cause and discuss your treatment options.",
      },
    ],
    faqs: [
      {
        question: "Which doctor should I consult for hip or shoulder pain in Saharanpur?",
        answer:
          "An orthopedic specialist can evaluate persistent hip or shoulder pain, assess joint movement, and recommend appropriate investigations or treatment. You can contact SCHARI in Saharanpur to arrange a consultation.",
      },
      {
        question: "Can frozen shoulder be treated without surgery?",
        answer:
          "Many cases of frozen shoulder are treated without surgery through guided exercises, physiotherapy, pain management, and other clinician-recommended options. The plan depends on pain, stiffness, and the stage of the condition.",
      },
      {
        question: "When might I need hip or shoulder replacement surgery?",
        answer:
          "Joint replacement may be considered when advanced joint damage causes persistent pain and significant limitations despite appropriate non-surgical care. The decision depends on the diagnosis, examination, imaging, overall health, and individual needs.",
      },
      {
        question: "What causes shoulder pain when lifting my arm?",
        answer:
          "Possible causes include rotator cuff problems, bursitis, frozen shoulder, tendon irritation, or joint conditions. An examination can help identify the likely cause and guide treatment.",
      },
      {
        question: "What is the cost of hip or shoulder treatment in Saharanpur?",
        answer:
          "Costs depend on the condition and the treatment required, including consultation, imaging, physiotherapy, medication, injections, or surgery. Contact SCHARI for current charges and a personalized estimate.",
      },
    ],
  },
],
    why: {
      title: "Why Choose Our Orthopedic Unit",
      subtitle: "Orthopedic consultations and appointment details in Saharanpur",
      points: [
        "Dr. Saamarthya Gupta is the Senior Consultant Surgeon and Chief Surgeon",
        "MBBS, MS, FIJR (Fellowship in Joint Replacement), Gold Medallist",
        "OPD hours: 11:00 AM–2:00 PM and 6:00 PM–9:00 PM",
        "Consultation fee: ₹100 first visit; ₹50 follow-up within one year",
      ],
    },
    steps: {
      title: "3 Easy Steps to Start Your Recovery",
      items: [
        {
          title: "Book Your Appointment Online",
          description:
            "Choose a convenient date and time using the form on this page.",
        },
        {
          title: "Consult Your Orthopedic Specialist",
          description:
            "The specialist reviews your history, examines your joint, and discusses any tests that may be needed.",
        },
        {
          title: "Start Your Personalized Treatment",
          description:
            "Receive a clear plan that may include therapy, medication, or surgery, with follow-up support.",
        },
      ],
    },
    testimonials: [
      {
        name: "Rajesh K.",
        location: "Saharanpur",
        rating: 5,
        text: "I had knee pain for almost two years and could barely climb stairs. The doctor explained every option clearly and I am now walking comfortably again.",
      },
      {
        name: "Sunita M.",
        location: "Saharanpur",
        rating: 5,
        text: "The team was caring and patient. My back pain has improved a lot after the treatment plan and physiotherapy sessions.",
      },
      {
        name: "Amit S.",
        location: "Haridwar",
        rating: 5,
        text: "After my ligament injury, the arthroscopic surgery was smooth and the recovery guidance was excellent. I got back to playing cricket.",
      },
    ],
    faqs: [
      {
        question: "Who is the orthopedic surgeon at Saharanpur Charitable Hospital?",
        answer:
          "Dr. Saamarthya Gupta is the Senior Consultant Surgeon and Chief Surgeon at SCHARI. His qualifications are MBBS, MS, FIJR (Fellowship in Joint Replacement), and Gold Medallist. He has 10+ years of surgical experience.",
      },
      {
        question: "What is the OPD doctor consultation fee for orthopedics?",
        answer:
          "The orthopedic consultation fee is ₹100 for a first visit and ₹50 for a follow-up within one year.",
      },
      {
        question: "When should I consider knee replacement surgery in Saharanpur?",
        answer:
          "Knee replacement may be discussed when knee arthritis causes ongoing pain and limits daily activities. Whether surgery is suitable depends on an orthopedic assessment, imaging, and the treatment options already considered.",
      },
      {
        question: "Are Ayushman Bharat PM-JAY and cashless health insurance accepted for orthopedic surgeries?",
        answer:
          "Please contact the hospital to confirm whether PM-JAY or a particular insurance or cashless plan is accepted for your procedure. Eligibility and approval can vary.",
      },
      {
        question: "Where is the orthopedic department located and what are the OPD timings?",
        answer:
          "The hospital is at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur. Orthopedic OPD hours are 11:00 AM–2:00 PM and 6:00 PM–9:00 PM. Please contact the hospital to confirm the schedule for the day you plan to visit.",
      },
    ],
  },
  {
    id: 2,
    slug: "gynaecology",
    title: "Gynaecology",
    subtitle: "Pregnancy, maternity & women's health",
    keywords: [
      "gynaecology services Saharanpur",
      "gynaecology department Saharanpur",
      "maternity hospital in Saharanpur",
      "pregnancy care Saharanpur",
      "antenatal care Saharanpur",
      "high-risk pregnancy care Saharanpur",
      "normal delivery and C-section care Saharanpur",
      "PCOS PCOD care Saharanpur",
      "menstrual health Saharanpur",
      "uterine fibroid and ovarian cyst care Saharanpur",
      "postnatal care Saharanpur",
    ],
    doctorSlug: "dr-javeria-fatimah",
    description:
      "Gynaecology and maternity consultations in Saharanpur with Dr. Javeria Fatimah (MBBS, DGO), who has 8+ years of clinical experience. Listed care areas include antenatal and high-risk pregnancy care, PCOS/PCOD, menstrual concerns, fibroid and ovarian cyst assessment, and postnatal guidance.",
    metaDescription:
      "Gynaecology & maternity care at SCHARI Saharanpur: pregnancy & high-risk pregnancy care, PCOS/PCOD, fibroids, ovarian cysts. Daily OPD 11 AM–6 PM, ₹100 fee.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के स्त्री रोग एवं प्रसूति विभाग में गर्भावस्था देखभाल, हाई-रिस्क प्रेगनेंसी, PCOS/PCOD, अनियमित पीरियड्स, फाइब्रॉइड और ओवेरियन सिस्ट का परामर्श उपलब्ध है। OPD प्रतिदिन सुबह 11:00 से शाम 6:00 बजे तक है; पहली फीस ₹100 और 1 वर्ष के भीतर फॉलो-अप ₹50 है।",
    discount: "₹100 First Visit",
    images: [
      "https://plus.unsplash.com/premium_photo-1702598564277-0984e20bafb7?q=80&w=1136&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1661606400554-a2055d50ee08?q=80&w=1169&auto=format&fit=crop",
    ],
    tags: ["Maternity", "PCOS Care", "Laparoscopy"],
    doctor: {
      name: "Dr. Javeria Fatimah",
      title: "Gynecologist & Obstetrician",
      qualification: "MBBS, DGO (Gynaecology)",
      experience: "8+ years of clinical experience",
      philosophy:
        "Clinical focus includes pregnancy and antenatal care, high-risk pregnancy, PCOS/PCOD, menstrual concerns, and postnatal care.",
      image:
        "/doctors/Javeria_Fatimah_ gynecologist.jpeg",
      badge: "GYNECOLOGY & OBSTETRICS",
      url: "/doctor/dr-javeria-fatimah"
    },
    problems: [
      {
        id: "01",
        slug: "high-risk-pregnancy",
        track: "Maternity",
        title: "High-Risk Pregnancy",
        description:
          "Assessment and follow-up for pregnancies that may need closer clinical attention.",
        img: "https://plus.unsplash.com/premium_photo-1664453891724-e8d5c42a91e8?q=80&w=686&auto=format&fit=crop",
        metaDescription:
          "High-risk pregnancy assessment, antenatal care and fetal monitoring at SCHARI, Dehradun Road, Saharanpur. Gynaecology OPD daily 11 AM–6 PM; ₹100 first visit.",
        faqs: [
          {
            question: "Which signs during pregnancy need prompt medical attention?",
            answer: "Bleeding or severe abdominal pain, reduced or unusual baby movements, swelling of the face or hands with headache, blood pressure that rises during pregnancy, or a gestational diabetes diagnosis should be reviewed by a doctor promptly.",
          },
          {
            question: "Where can I get high-risk pregnancy follow-up in Saharanpur?",
            answer: "The gynaecology department at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, lists antenatal care and fetal monitoring. OPD is open daily from 11:00 AM to 6:00 PM; the first consultation is ₹100 and a follow-up within one year is ₹50.",
          },
        ],
        symptoms: [
          "Blood pressure that rises during pregnancy",
          "Gestational diabetes diagnosis",
          "Reduced or unusual baby movements",
          "Swelling of face or hands with headache",
          "Bleeding or severe abdominal pain",
        ],
        content: [
          {
            heading: "Understanding High-Risk Pregnancy",
            body: "A pregnancy may need closer clinical review because of a patient's health, pregnancy history, or a concern that develops during pregnancy. A clinician assesses each situation individually.",
          },
          {
            heading: "Antenatal Care and Monitoring",
            body: "Dr. Javeria's listed services include antenatal care and fetal monitoring. The doctor can discuss which follow-up and monitoring are appropriate for each pregnancy.",
          },
          {
            heading: "Discussing Next Steps",
            body: "Bring relevant medical and pregnancy history to the consultation. Dr. Javeria can review the information and discuss appropriate next steps.",
          },
        ],
      },
      {
        id: "02",
        slug: "pcos-pcod",
        track: "Endocrinology",
        title: "PCOS / PCOD Management",
        description:
          "Evaluation and ongoing management for PCOS/PCOD based on symptoms and clinical assessment.",
        img: "https://plus.unsplash.com/premium_photo-1661606400554-a2055d50ee08?q=80&w=1169&auto=format&fit=crop",
        metaDescription:
          "PCOS/PCOD evaluation and management in Saharanpur for irregular periods, acne, weight changes and difficulty conceiving. Daily OPD 11 AM–6 PM at SCHARI.",
        faqs: [
          {
            question: "What symptoms may be linked to PCOS/PCOD?",
            answer: "PCOS/PCOD may be associated with irregular or missed periods, acne, excess facial or body hair, weight changes, or difficulty conceiving. Symptoms vary from person to person.",
          },
          {
            question: "What should I bring to a PCOS/PCOD consultation at SCHARI Saharanpur?",
            answer: "Bring your menstrual history, previous reports, and a list of current medicines. Gynaecology OPD is open daily from 11:00 AM to 6:00 PM, and the first consultation is ₹100.",
          },
        ],
        symptoms: [
          "Irregular or missed periods",
          "Excess facial or body hair",
          "Acne and oily skin",
          "Weight gain or difficulty losing weight",
          "Difficulty conceiving",
        ],
        content: [
          {
            heading: "Common PCOS / PCOD Concerns",
            body: "PCOS/PCOD may be associated with irregular or missed periods, acne, excess facial or body hair, weight changes, or difficulty conceiving. Symptoms vary from person to person.",
          },
          {
            heading: "Assessment and Management",
            body: "A consultation may include a review of symptoms, menstrual history, and available reports. Medical treatment or lifestyle guidance may be discussed when appropriate.",
          },
          {
            heading: "Follow-Up Care",
            body: "Follow-up recommendations depend on each patient's symptoms, health history, and treatment plan. Bring previous reports and a list of current medicines to the consultation.",
          },
        ],
      },
      {
        id: "03",
        slug: "fibroids-ovarian-cysts",
        track: "Gynecological Care",
        title: "Fibroids & Ovarian Cysts",
        description:
          "Assessment and treatment planning for uterine fibroids and ovarian cysts.",
        img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1000&auto=format&fit=crop",
        metaDescription:
          "Assessment and care options for uterine fibroids and ovarian cysts in Saharanpur, including heavy bleeding and pelvic pressure. Gynaecology OPD at SCHARI.",
        faqs: [
          {
            question: "What symptoms can fibroids or ovarian cysts cause?",
            answer: "Uterine fibroids and ovarian cysts may be associated with heavy or prolonged bleeding, pelvic pressure, frequent urination, lower back discomfort, or pain during intercourse.",
          },
          {
            question: "Is a procedure always needed for fibroids or ovarian cysts?",
            answer: "Not necessarily. Assessment and treatment depend on symptoms and clinical findings. Listed gynecological services include laparoscopic procedures, and the doctor can discuss whether any procedure is appropriate.",
          },
        ],
        symptoms: [
          "Heavy or prolonged menstrual bleeding",
          "Pelvic pressure or fullness",
          "Frequent urination",
          "Lower back ache",
          "Pain during intercourse",
        ],
        content: [
          {
            heading: "Pelvic Growths & Discomfort",
            body: "Uterine fibroids and ovarian cysts may be associated with heavy or prolonged bleeding, pelvic pressure, frequent urination, or lower back discomfort.",
          },
          {
            heading: "Assessment and Care Options",
            body: "Assessment and treatment depend on symptoms and clinical findings. The listed gynecological services include laparoscopic procedures; the doctor can discuss whether any procedure is appropriate for an individual case.",
          },
          {
            heading: "Monitoring Over Time",
            body: "The doctor can explain whether follow-up or treatment is appropriate after reviewing each patient's symptoms and clinical findings.",
          },
        ],
      },
      {
        id: "04",
        slug: "pregnancy-care",
        track: "Maternity",
        title: "Pregnancy Care",
        description:
          "Antenatal checkups, pregnancy monitoring, and guidance throughout pregnancy.",
        img: "https://plus.unsplash.com/premium_photo-1702598564277-0984e20bafb7?q=80&w=1136&auto=format&fit=crop",
        metaDescription:
          "Pregnancy and antenatal checkups, delivery care discussion and postnatal guidance at SCHARI, Saharanpur. Daily OPD 11 AM–6 PM; ₹100 first consultation.",
        faqs: [
          {
            question: "Does SCHARI Saharanpur provide delivery and postnatal care?",
            answer: "Listed services include care related to normal delivery and cesarean section, as well as postnatal recovery and lactation guidance. Patients can discuss care options during a consultation.",
          },
          {
            question: "When should I see a doctor during pregnancy?",
            answer: "Spotting or bleeding, pain in the lower abdomen, fluid leaking from the vagina, or severe or lasting morning sickness should be reviewed by a doctor.",
          },
        ],
        symptoms: [
          "A missed period or positive home test",
          "Morning sickness that is severe or lasting",
          "Spotting or bleeding",
          "Pain in the lower abdomen",
          "Fluid leaking from the vagina",
        ],
        content: [
          {
            heading: "Complete Antenatal Journey",
            body: "Antenatal consultations provide an opportunity to discuss pregnancy progress, health concerns, and the next steps in care.",
          },
          {
            heading: "Discussing Delivery Care",
            body: "Dr. Javeria's listed services include care related to normal delivery and cesarean section. Patients can discuss their questions and care options during a consultation.",
          },
          {
            heading: "Postnatal Care",
            body: "Listed postnatal services include recovery and lactation guidance after delivery.",
          },
        ],
      },
    ],
    why: {
      title: "Gynaecology Care at SCHARI",
      subtitle: "Meet the specialist and review the department's listed care areas",
      points: [
        "Dr. Javeria Fatimah holds an MBBS and DGO in Gynaecology and has 8+ years of clinical experience.",
        "Her listed clinical focus includes pregnancy care, high-risk pregnancy, PCOS/PCOD, menstrual concerns, fibroids, and ovarian cysts.",
        "Listed services include antenatal care, fetal monitoring, gynecological laparoscopic procedures, and postnatal guidance.",
        "Consultations are available in Hindi, English, and Urdu.",
      ],
    },
    steps: {
      title: "3 Easy Steps",
      items: [
        {
          title: "Book a Consultation",
          description:
            "Use the hospital's appointment page or call to confirm availability.",
        },
        {
          title: "Consult With Your Specialist",
          description:
            "Discuss your symptoms, medical history, and questions with Dr. Javeria.",
        },
        {
          title: "Discuss Next Steps",
          description:
            "The doctor can explain the assessment and care options relevant to your situation.",
        },
      ],
    },
    faqs: [
      {
        question: "Who provides gynaecology and obstetric consultations at SCHARI?",
        answer:
          "Dr. Javeria Fatimah holds an MBBS and DGO in Gynaecology and has 8+ years of clinical experience. She consults at Saharanpur Charitable Hospital and Research Institute in Saharanpur.",
      },
      {
        question: "What are the gynaecology OPD hours and consultation fees?",
        answer:
          "Dr. Javeria's OPD is open every day from 11:00 AM to 6:00 PM. The first consultation is ₹100. A follow-up visit within one year is ₹50.",
      },
      {
        question: "What gynaecology and maternity services are listed?",
        answer:
          "Listed services include antenatal care and fetal monitoring, care related to normal delivery and cesarean section, PCOS/PCOD management, menstrual health, assessment of fibroids and ovarian cysts, gynecological laparoscopic procedures, and postnatal and lactation guidance.",
      },
      {
        question: "What concerns can I discuss with the gynaecology specialist?",
        answer:
          "Patients can discuss pregnancy care, PCOS/PCOD, irregular or heavy periods, pelvic pain, fibroids, ovarian cysts, reproductive infections, and adolescent health with Dr. Javeria.",
      },
      {
        question: "Which languages does Dr. Javeria speak?",
        answer:
          "Dr. Javeria speaks Hindi, English, and Urdu.",
      },
    ],
  },

  {
    id: 3,
    slug: "pediatrics",
    title: "Pediatrics",
    subtitle: "Child Healthcare & Immunization",
    keywords: [
      "children hospital in Saharanpur",
      "pediatric hospital Saharanpur",
      "child care hospital Saharanpur",
      "newborn care hospital Saharanpur",
      "NICU hospital Saharanpur",
      "child vaccination center Saharanpur",
      "pediatrics department Saharanpur",
      "SCHARI hospital Saharanpur",
    ],
    doctorSlug: "dr-surekha-meena", 
    description: "Comprehensive child healthcare, newborn care and vaccination in Saharanpur. Led by Dr. Surekha Meena (MBBS, DCH, DNB Paediatrics) with 24/7 NICU, childhood asthma, growth monitoring, and routine immunization at ₹100 OPD.",
    metaDescription: "Pediatrics & child care at SCHARI, Dehradun Road, Saharanpur: newborn care, NICU, child vaccination, asthma & growth monitoring. ₹100 OPD consultation.",
    hindiSummary: "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के शिशु रोग विभाग में नवजात शिशु देखभाल, NICU, बच्चों का टीकाकरण, अस्थमा व एलर्जी और ग्रोथ मॉनिटरिंग की सुविधा उपलब्ध है। OPD परामर्श फीस ₹100 है।",
    discount: "₹100 OPD",
    icon: Baby,
    images: [
     '/services/padiatrics_saharanpur_charitable_hospital.webp',
    ],
    tags: ["Vaccination", "Newborn Care", "Growth Monitoring"],
    doctor: {
      name: "Dr. Surekha Meena",
      title: "Chief Consultant Pediatrician",
      qualification: "MBBS, DCH, DNB (Paediatrics)",
      experience: "10 years + of clinical practice",
      philosophy: "Gentle, compassionate healthcare ensuring every child grows up healthy, strong, and resilient.",
      image: "/doctors/surekha_meena_paediatrics.jpeg",
      badge: "HEAD OF PEDIATRICS",
      url:"/doctor/dr-surekha-meena"
    },
    problems: [
   {
    id: "01",
    slug: "vaccination-schedules",
    track: "Immunization",
    title: "Vaccination Schedules",
    description:
      "Complete WHO-compliant immunization tracking and administration.",
    img: "/services/vaccination_shedule.webp",
    metaDescription:
      "Child vaccination in Saharanpur: immunization schedule review, missed-dose catch-up and vaccination records at SCHARI pediatrics. ₹100 OPD.",
    faqs: [
      {
        question: "What should I do if my child missed a vaccine dose?",
        answer: "A missed or delayed dose does not always mean starting again. In most cases the pediatrician can arrange a catch-up schedule, so contact the clinic as soon as you notice a missed dose.",
      },
      {
        question: "What reactions are common after a vaccination?",
        answer: "Mild fever, fussiness, or soreness at the injection site is common for a day or two. Seek medical advice if the fever is high or lasts longer, or if you notice unusual drowsiness, inconsolable crying, breathing difficulty, facial swelling, or a rash.",
      },
    ],
    symptoms: [
      "Missed or delayed vaccine doses",
      "Mild fever after a vaccination",
      "Swelling or redness at the injection site",
      "Unsure which vaccines are due for your child's age",
      "Preparing for school or travel requirements",
    ],
    content: [
      {
        heading: "Why Childhood Vaccination Matters",
        body: "Vaccines help protect infants and children from serious infectious diseases such as measles, polio, hepatitis B, diphtheria, tetanus, and whooping cough. Timely immunization also helps protect other children in the community who are too young or unable to be vaccinated.",
      },
      {
        heading: "Which Vaccines Does My Child Need?",
        body: "The vaccines recommended depend on your child's age and the national immunization schedule. Your pediatrician can review your child's vaccination card and explain which doses are due now and which are coming next.",
      },
      {
        heading: "What If a Dose Was Missed?",
        body: "A missed or delayed dose does not always mean starting again. In most cases your pediatrician can arrange a catch-up schedule. Contact the clinic as soon as you notice a missed dose.",
      },
      {
        heading: "Common Reactions After Vaccination",
        body: "Mild fever, fussiness, or soreness at the injection site is common for a day or two. Seek medical advice if the fever is high or lasts longer, if your child is unusually drowsy, cries inconsolably, or you notice breathing difficulty, swelling of the face, or a rash.",
      },
      {
        heading: "Keeping a Vaccination Record",
        body: "Keep your child's immunization card safe and bring it to every visit. A complete record is often needed for school admission, travel, and future medical care.",
      },
    ],
    
    
  },
  {
    id: "02",
    slug: "asthma-allergies",
    track: "Respiratory",
    title: "Asthma & Allergies",
    description: "Pediatric pulmonary care and allergy management.",
    img: "/services/asthmaandallergies_sahranpur.webp",
    metaDescription:
      "Childhood asthma and allergy care in Saharanpur: trigger assessment, inhaler and nebulization guidance at SCHARI pediatrics, Dehradun Road. ₹100 OPD.",
    faqs: [
      {
        question: "What can trigger asthma and allergies in children?",
        answer: "Dust mites, smoke, air pollution, pollen, pets, cold air, viral infections, and strong smells can trigger symptoms. Identifying your child's triggers is an important step in controlling the condition.",
      },
      {
        question: "When does a child with asthma need urgent care?",
        answer: "Seek immediate help if your child is struggling to breathe, cannot speak or feed comfortably, has bluish lips, or the rescue inhaler does not give relief. Swelling of the lips or face after eating is also an emergency.",
      },
    ],
    symptoms: [
      "Wheezing or a whistling sound while breathing",
      "Cough that is worse at night or after play",
      "Shortness of breath or fast breathing",
      "Frequent sneezing, runny nose, or itchy eyes",
      "Skin rashes or hives after certain foods or dust",
    ],
    content: [
      {
        heading: "What Are Childhood Asthma and Allergies?",
        body: "Asthma is a long-term condition in which the airways become inflamed and narrow, making breathing difficult. Allergies occur when the body reacts strongly to things such as dust, pollen, pets, or certain foods. The two often occur together in children.",
      },
      {
        heading: "Common Triggers",
        body: "Dust mites, smoke, air pollution, pollen, pets, cold air, viral infections, and strong smells can trigger symptoms. Identifying your child's triggers is an important step in controlling the condition.",
      },
      {
        heading: "Warning Signs That Need Urgent Care",
        body: "Seek immediate medical help if your child is struggling to breathe, cannot speak or feed comfortably, has bluish lips, or the rescue inhaler does not give relief. Swelling of the lips or face after eating something is also an emergency.",
      },
      {
        heading: "How Is It Diagnosed?",
        body: "A pediatrician will ask about symptoms, triggers, and family history, and examine your child's chest. Depending on age and findings, breathing tests, allergy tests, or chest X-rays may be advised.",
      },
      {
        heading: "Treatment and Daily Management",
        body: "Treatment may include reliever and controller inhalers, nebulization, allergy medicines, and avoiding known triggers. Most children do well with a written asthma action plan, correct inhaler technique, and regular follow-up.",
      },
      {
        heading: "When Should You Consult a Pediatrician?",
        body: "Book a visit if your child coughs or wheezes repeatedly, gets breathless with play, or has frequent night-time cough. Early assessment helps prevent serious flare-ups.",
      },
    ],
  },
  {
    id: "03",
    slug: "newborn-health",
    track: "Newborn Care",
    title: "Newborn Health",
    description:
      "Health assessments, feeding guidance, and monitoring during early infancy.",
    img: "/services/newBornBabie_sahranpurCharitableHospital.png",
    metaDescription:
      "Newborn baby care in Saharanpur: feeding and weight checks, newborn jaundice assessment and parent guidance at SCHARI pediatrics. ₹100 OPD.",
    faqs: [
      {
        question: "Is newborn jaundice serious?",
        answer: "Mild yellowing of the skin is common in the first week and is usually harmless. Jaundice that appears early, spreads quickly, or lasts longer needs a doctor's assessment and may need a blood test.",
      },
      {
        question: "What are the danger signs in a newborn baby?",
        answer: "Take your baby to a doctor immediately for fever, refusal to feed, very sleepy or limp behavior, fast or difficult breathing, vomiting everything, or fewer wet diapers than usual.",
      },
    ],
    symptoms: [
      "Yellowish skin or eyes (jaundice)",
      "Poor feeding or difficulty latching",
      "Fever or unusually low body temperature",
      "Excessive crying or colic",
      "Slow weight gain",
    ],
    content: [
      {
        heading: "The First Weeks Matter",
        body: "The first few weeks of life are a period of rapid adjustment. Regular newborn checkups help make sure your baby is feeding well, gaining weight, and developing normally.",
      },
      {
        heading: "Feeding and Weight Gain",
        body: "Most newborns feed frequently, often 8 to 12 times a day. A pediatrician can check latching, milk intake, and weight gain, and guide you if feeding is difficult.",
      },
      {
        heading: "Newborn Jaundice",
        body: "Mild yellowing of the skin is common in the first week. It is usually harmless, but jaundice that appears early, spreads quickly, or lasts longer needs a doctor's assessment and may need a blood test.",
      },
      {
        heading: "Danger Signs in a Newborn",
        body: "Take your baby to a doctor immediately for fever, refusal to feed, very sleepy or limp behavior, fast or difficult breathing, vomiting everything, or fewer wet diapers than usual.",
      },
      {
        heading: "Support for New Parents",
        body: "Colic, sleep patterns, cord care, and bathing are common worries. Your pediatrician can answer your questions so you feel more confident caring for your baby at home.",
      },
    ],
  },
  {
    id: "04",
    slug: "growth-monitoring",
    track: "Growth & Development",
    title: "Growth Monitoring",
    description:
      "Regular assessment of height, weight, and developmental milestones.",
    img: "/services/growthAndMontitoring.jpg",
    metaDescription:
      "Child growth and milestone monitoring in Saharanpur: height, weight and development checks with nutrition guidance at SCHARI pediatrics. ₹100 OPD.",
    faqs: [
      {
        question: "What does growth monitoring include?",
        answer: "Growth monitoring means regularly measuring your child's height, weight, and head size and plotting them on standard growth charts, along with checking developmental milestones such as sitting, walking, and speaking.",
      },
      {
        question: "When should I consult a pediatrician about my child's growth?",
        answer: "Consult a doctor if your child has stopped gaining weight, seems to have lost skills they previously had, or is not meeting milestones for their age.",
      },
    ],
    symptoms: [
      "Height or weight much lower or higher than other children of the same age",
      "Delayed sitting, walking, or talking",
      "Poor appetite or fussy eating",
      "Frequent illness",
      "Difficulty with learning, attention, or behavior",
    ],
    content: [
      {
        heading: "What Is Growth Monitoring?",
        body: "Growth monitoring means regularly measuring your child's height, weight, and head size and plotting them on standard growth charts. It shows whether your child is growing steadily over time.",
      },
      {
        heading: "Developmental Milestones",
        body: "Milestones such as smiling, sitting, walking, speaking, and playing with others show how a child is developing. Every child learns at their own pace, but large delays should be assessed.",
      },
      {
        heading: "Causes of Slow Growth",
        body: "Slow growth may be linked to poor nutrition, frequent infections, hormonal or thyroid problems, chronic illness, or family patterns. Finding the cause guides the right treatment.",
      },
      {
        heading: "Nutrition for Healthy Growth",
        body: "A balanced diet with enough protein, iron, calcium, and vitamins supports growth. Your pediatrician can suggest age-appropriate foods and supplements only when they are needed.",
      },
      {
        heading: "When Should You Consult a Pediatrician?",
        body: "Consult a doctor if your child has stopped gaining weight, seems to have lost skills they previously had, or is not meeting milestones for their age. Early support often makes a big difference.",
      },
    ],
  },
    ],

    why: {
  title: "Why Choose Our Pediatric Care",
  subtitle: "Gentle, expert care for every stage of childhood",
  points: [
    "Experienced pediatrician  with 10+ years of child care",
    "Complete immunization and growth monitoring under one roof",
    "Kid-friendly, comforting environment",
    "Clear guidance for parents at every visit",
  ],
},
steps: {
  title: "3 Easy Steps to Your Child's Care",
  items: [
    { title: "Book Your Appointment Online", description: "Choose a convenient date and time using the form on this page." },
    { title: "Consult Your Pediatrician", description: "The doctor examines your child and reviews their history." },
    { title: "Follow the Care Plan", description: "Receive clear guidance, treatment, and follow-up visits." },
  ],
},
testimonials: [],
    faqs: [
      {
        question: "Who is the lead child specialist and pediatrician at Saharanpur Charitable Hospital?",
        answer: "Dr. Surekha Meena (MBBS, DCH, DNB Paediatrics) is the Chief Consultant Pediatrician at SCHARI. With over 10 years of clinical experience, she specializes in newborn care, Level 2 NICU stabilization, routine childhood immunization, growth tracking, and pediatric asthma management.",
      },
      {
        question: "What is the consultation fee for pediatric OPD?",
        answer: "The pediatric OPD consultation fee is ₹100 for a first visit and ₹50 for a follow-up within 7 days. Pediatric emergency and neonatal ICU support are active 24 hours a day, 365 days a year.",
      },
      {
        question: "Does the hospital have a dedicated NICU for premature or jaundiced babies?",
        answer: "Yes. Saharanpur Charitable Hospital features an advanced Neonatal Intensive Care Unit (NICU) equipped with warmers, phototherapy units, multipara monitors, and syringe pumps for critical care of premature or low-birth-weight newborns.",
      },
      {
        question: "Are complete IAP and WHO childhood vaccination schedules available?",
        answer: "Yes. We maintain a full inventory of WHO and Indian Academy of Pediatrics (IAP) approved vaccines with strict cold-chain monitoring for infants, toddlers, and adolescents.",
      },
      {
        question: "When should I bring my child for emergency pediatric care?",
        answer: "Seek immediate hospital care for breathing difficulty, persistent high fever exceeding 102°F, continuous vomiting or inability to retain fluids, extreme lethargy, bluish lips, or sudden allergic rashes. Our casualty and pediatric teams are available 24/7.",
      },
    ],
  },
  {
    id: 4,
    slug: "general-physician",
    title: "General Physician",
    subtitle: "Internal Medicine & Primary Care",
    keywords: [
      "general physician in Saharanpur",
      "general medicine hospital in Saharanpur",
      "internal medicine department Saharanpur",
      "senior general physician Saharanpur",
      "diabetes and blood pressure hospital Saharanpur",
      "fever dengue typhoid hospital Saharanpur",
      "routine health checkup Saharanpur",
      "charitable hospital general medicine Saharanpur",
      "SCHARI hospital Saharanpur",
    ],
    doctorSlug: "dr-rajendran-pillai",
    description: "Experienced General Physician & Internal Medicine department at Saharanpur Charitable Hospital (Dehradun Road). Evaluation and care for fever, dengue, diabetes, BP, and thyroid with 24/7 emergency & lab. ₹100 OPD (₹50 follow-up within 7 days).",
    hindiSummary: "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के जनरल मेडिसिन विभाग में बुखार, डेंगू, टाइफाइड, डायबिटीज (शुगर), ब्लड प्रेशर और थायरॉयड का परामर्श उपलब्ध है। नई OPD फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है। 24×7 इमरजेंसी और इन-हाउस पैथोलॉजी लैब की सुविधा उपलब्ध है।",
    discount: "₹100 OPD",
    icon: Stethoscope,
    images: [
      'https://plus.unsplash.com/premium_photo-1673953509975-576678fa6710?q=80&w=1170&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1170&auto=format&fit=crop'
    ],
    tags: ["Diabetes Care", "Hypertension", "Health Screening"],
    doctor: {
      name: "Dr. Rajendran Pillai",
      title: "Senior General Physician",
      qualification: "MBBS, MD (General Medicine)",
      experience: "40+ years of clinical practice",
      philosophy: "Thorough clinical evaluation, clear guidance, and structured long-term follow-up for adult and senior health.",
      image: "/doctors/rajendra_pillai_General Medicine.jpeg",
      badge: "INTERNAL MEDICINE",
      url:"/doctor/dr-rajendran-pillai"
    },
    problems: [
     {
    id: "01",
    slug: "diabetes-blood-pressure",
    track: "Metabolic",
    title: "Diabetes & Blood Pressure",
    description: "Structured monitoring and medication management.",
    img: "/services/dibaties_bloodPressure_sahranpurCharitableHospital.jpg",
    symptoms: [
      "Increased thirst and frequent urination",
      "Unexplained tiredness or weight loss",
      "Blurred vision",
      "Headaches or dizziness",
      "Slow-healing wounds or tingling in the feet",
    ],
    content: [
      {
        heading: "What Are Diabetes and High Blood Pressure?",
        body: "Diabetes is a condition in which blood sugar stays higher than normal. High blood pressure (hypertension) means the force of blood against artery walls is consistently too high. Both often cause no symptoms early on, which is why regular checks matter.",
      },
      {
        heading: "Why Control Matters",
        body: "Long-term uncontrolled sugar or blood pressure can damage the heart, kidneys, eyes, and nerves, and raise the risk of stroke and heart attack. Good control greatly lowers these risks.",
      },
      {
        heading: "Symptoms You Should Not Ignore",
        body: "Very high thirst with vomiting, confusion, severe headache, chest pain, sudden weakness on one side, or difficulty speaking needs emergency care. Do not wait for symptoms before getting checked.",
      },
      {
        heading: "How Are They Diagnosed and Monitored?",
        body: "Diagnosis usually involves blood pressure readings and blood tests such as fasting sugar and HbA1c. Regular monitoring of sugar, blood pressure, kidney function, and cholesterol helps your doctor adjust treatment.",
      },
      {
        heading: "Treatment and Lifestyle Management",
        body: "Care may include prescribed medicines, a balanced diet, regular physical activity, weight management, reduced salt, and quitting tobacco. Take medicines as prescribed and do not stop them without your doctor's advice.",
      },
      {
        heading: "When Should You Consult a Physician?",
        body: "See a doctor if you have a family history of diabetes or hypertension, repeatedly high home readings, or symptoms such as excess thirst and tiredness. Regular follow-up is key to long-term control.",
      },
    ],
    faqs: [
      {
        question: "What tests are available for diabetes and blood pressure at SCHARI Saharanpur?",
        answer: "Our in-house pathology lab provides fasting and post-meal blood sugar, HbA1c, lipid profile, kidney function (KFT), and digital ECG testing alongside ₹100 OPD physician consultations.",
      },
      {
        question: "How much does a diabetes or BP follow-up visit cost at Saharanpur Charitable Hospital?",
        answer: "A new General Medicine OPD visit is ₹100, and follow-up visits within 7 days are ₹50, making regular chronic care affordable for families in Saharanpur.",
      },
    ],
    
  },
  {
    id: "02",
    slug: "fever-infections",
    track: "Acute Care",
    title: "Fever & Infections",
    description: "Rapid diagnostic panels and targeted recovery therapies.",
    img: "https://plus.unsplash.com/premium_photo-1661595297918-ddeafaaf5b8a?q=80&w=1000&auto=format&fit=crop",
    symptoms: [
      "Fever with chills or sweating",
      "Body ache and severe fatigue",
      "Cough, sore throat, or runny nose",
      "Vomiting, loose motions, or stomach pain",
      "Rash or pain behind the eyes",
    ],
    content: [
      {
        heading: "Understanding Fever",
        body: "Fever is the body's response to an infection or inflammation. It can be caused by viral infections, bacterial infections, or vector-borne illnesses such as dengue, malaria, and typhoid.",
      },
      {
        heading: "Common Causes",
        body: "Seasonal flu, throat and chest infections, urinary infections, stomach infections, and mosquito-borne diseases are among the common causes. The cause decides the treatment, so avoid starting antibiotics on your own.",
      },
      {
        heading: "Warning Signs That Need Prompt Care",
        body: "Seek urgent medical help for fever lasting more than three days, very high fever, confusion, severe headache with neck stiffness, breathing difficulty, persistent vomiting, bleeding, or signs of dehydration.",
      },
      {
        heading: "How Is the Cause Found?",
        body: "Your doctor will examine you and may advise tests such as a complete blood count, malaria and dengue tests, urine tests, or chest X-ray to find the cause of the fever.",
      },
      {
        heading: "Treatment and Recovery",
        body: "Treatment may include fever medicines, fluids, rest, and targeted therapy such as antibiotics only when needed. Some patients who cannot drink enough may need intravenous fluids.",
      },
    ],
    faqs: [
      {
        question: "Are dengue, malaria, and typhoid tests available at SCHARI Saharanpur?",
        answer: "Yes. Our 24/7 pathology lab conducts CBC with platelet counts, Dengue NS1 antigen, malaria, and typhoid tests, with emergency IV fluid and inpatient support when required.",
      },
      {
        question: "When should I visit the hospital emergency for high fever?",
        answer: "Visit our 24/7 emergency unit at Jail Chungi, Dehradun Road if fever lasts beyond 3 days, exceeds 102°F, or is accompanied by severe weakness, vomiting, bleeding, or breathing difficulty.",
      },
    ],
  },
  {
    id: "03",
    slug: "routine-health-checkups",
    track: "Preventative Health",
    title: "Routine Health Checkups",
    description:
      "Health assessments and screening recommendations based on your age and risk factors.",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop",
    symptoms: [
      "No recent health checkup in the last year",
      "Family history of diabetes, heart disease, or cancer",
      "Age 40 or above",
      "Smoking, obesity, or a sedentary lifestyle",
      "Needing a medical check for work or travel",
    ],
    content: [
      {
        heading: "Why Regular Checkups Matter",
        body: "Many conditions such as high blood pressure, diabetes, and high cholesterol do not cause symptoms in the early stages. Regular checkups can detect them early, when they are easiest to manage.",
      },
      {
        heading: "What a Checkup May Include",
        body: "A routine checkup usually includes a physical examination, blood pressure, weight and BMI, and blood tests for sugar, cholesterol, kidney, liver, and thyroid function. Other tests such as ECG may be added based on your age and risk.",
      },
      {
        heading: "Screening Based on Your Age and Risk",
        body: "The tests you need depend on your age, gender, family history, and lifestyle. Your physician will recommend a suitable screening plan rather than a one-size-fits-all package.",
      },
      {
        heading: "How Often Should You Get Checked?",
        body: "Many healthy adults benefit from a yearly checkup, while people with existing conditions may need more frequent follow-up. Your doctor can suggest a schedule that fits you.",
      },
      {
        heading: "Preparing for Your Checkup",
        body: "Follow any fasting instructions given by the clinic, carry earlier reports and a list of your medicines, and note any symptoms you want to discuss.",
      },
    ],
    faqs: [
      {
        question: "What is included in a routine health checkup at SCHARI Saharanpur?",
        answer: "Depending on your age and risk factors, your physician may advise CBC, fasting blood sugar, HbA1c, lipid profile, liver and kidney function tests, thyroid (TSH), and ECG.",
      },
      {
        question: "Do I need an appointment for a routine physician checkup?",
        answer: "General Medicine OPD runs from 11:00 AM to 2:00 PM at ₹100 registration (₹50 follow-up within 7 days). You can book online or register at the OPD desk.",
      },
    ],
  },
  {
    id: "04",
    slug: "thyroid-cholesterol",
    track: "Chronic Care",
    title: "Thyroid & Cholesterol Management",
    description:
      "Clinical evaluation and ongoing monitoring of thyroid function and cholesterol levels.",
    img: "/services/Thyroid_and_Cholesterol_Management_sahranpur_charitable_hospital.webp",
    symptoms: [
      "Unexplained weight gain or weight loss",
      "Tiredness, feeling cold, or feeling too hot",
      "Hair fall or dry skin",
      "Swelling in the neck",
      "Palpitations or irregular periods",
    ],
    content: [
      {
        heading: "What Do the Thyroid and Cholesterol Do?",
        body: "The thyroid gland produces hormones that control metabolism, energy, and heart rate. Cholesterol is a type of fat in the blood; high levels of LDL (bad) cholesterol can build up in the arteries over time.",
      },
      {
        heading: "Thyroid Problems",
        body: "An underactive thyroid (hypothyroidism) can cause tiredness, weight gain, and feeling cold. An overactive thyroid (hyperthyroidism) can cause weight loss, sweating, and fast heartbeat. A simple blood test can detect both.",
      },
      {
        heading: "High Cholesterol",
        body: "High cholesterol usually causes no symptoms but increases the risk of heart disease and stroke. A lipid profile blood test shows your cholesterol levels and helps your doctor assess your heart risk.",
      },
      {
        heading: "Treatment Options",
        body: "Thyroid conditions are commonly managed with daily medication and regular blood tests. High cholesterol is managed with diet, exercise, and, where needed, cholesterol-lowering medicines chosen by your doctor.",
      },
      {
        heading: "Long-Term Monitoring",
        body: "Both conditions need follow-up tests to make sure treatment is working. Do not change or stop your medicines without medical advice.",
      },
    ],
    faqs: [
      {
        question: "Are thyroid (TSH) and lipid profile tests done inside the hospital?",
        answer: "Yes. SCHARI Saharanpur offers in-house thyroid function (TSH, T3, T4) and lipid profile blood tests, with physician review during morning OPD (11:00 AM to 2:00 PM).",
      },
      {
        question: "How often should thyroid and cholesterol levels be rechecked?",
        answer: "Thyroid levels are typically rechecked every 6–12 weeks after dose adjustments, and lipid profiles every 3–6 months as advised by your general physician.",
      },
    ],
  },
    ],
     why: {
    title: "Why Choose Our General Medicine Department",
    subtitle: "Accessible internal medicine, diagnostics, and 24/7 care in Saharanpur",
    points: [
      "Senior internal medicine consultation with 40+ years of clinical experience",
      "Charitable OPD fees: ₹100 first visit and ₹50 follow-up within 7 days",
      "24/7 emergency unit, inpatient wards, and in-house pathology & ECG diagnostics",
      "Conveniently located at Jail Chungi, Dehradun Road, Saharanpur",
    ],
  },
  steps: {
    title: "3 Easy Steps to Better Health",
    items: [
      {
        title: "Book Your Appointment Online",
        description:
          "Choose a convenient date and time using the form on this page.",
      },
      {
        title: "Consult Your Physician",
        description:
          "Your doctor reviews your symptoms and history, examines you, and advises the right tests.",
      },
      {
        title: "Follow Your Care Plan",
        description:
          "Receive a clear plan with medication, lifestyle guidance, and follow-up visits.",
      },
    ],
  },
  testimonials: [], // add real patient reviews here
    faqs: [
      {
        question: "What facilities are available in the General Medicine department at SCHARI Saharanpur?",
        answer: "Saharanpur Charitable Hospital provides daily General Medicine OPD (11:00 AM to 2:00 PM), 24/7 emergency and casualty care, in-house pathology testing (CBC, Dengue, Typhoid, HbA1c, Lipid Profile, Thyroid), digital ECG, X-ray, and inpatient ward support.",
      },
      {
        question: "What is the consultation fee for General Medicine OPD?",
        answer: "The General Medicine OPD consultation fee is ₹100 for a new visit and ₹50 for a follow-up visit within 7 days.",
      },
      {
        question: "Can chronic conditions like Diabetes and High Blood Pressure be managed at this hospital?",
        answer: "Yes. Our General Medicine department provides structured evaluation, HbA1c and blood pressure monitoring, and ongoing follow-up care for diabetes, hypertension, thyroid, and cholesterol conditions.",
      },
      {
        question: "What emergency care is available for Dengue, Typhoid, and Malaria fevers?",
        answer: "SCHARI offers 24/7 emergency admission, rapid in-house blood testing (CBC, platelet count, NS1 dengue antigen, typhoid, and malaria panels), intravenous hydration, and continuous medical supervision.",
      },
      {
        question: "Where is Saharanpur Charitable Hospital located and which areas does it serve?",
        answer: "The hospital is located at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur (247001), serving patients from Saharanpur city as well as Deoband, Behat, Nakur, Gangoh, and nearby towns.",
      },
    ],
  },
  {
    id: 5,
    slug: "general-surgery",
    title: "General Surgery",
    subtitle: "Minimally Invasive Procedures",
    keywords: [
      "general surgery hospital in Saharanpur",
      "laparoscopic surgery hospital Saharanpur",
      "gallbladder stone surgery Saharanpur",
      "hernia surgery hospital Saharanpur",
      "piles fissure treatment Saharanpur",
      "appendicitis surgery Saharanpur",
      "general surgery department Saharanpur",
      "SCHARI hospital Saharanpur",
    ],
    doctorSlug: "dr-ratnakar",
    description: "Advanced laparoscopic and general surgery hospital in Saharanpur. Led by Dr. Ratnakar (MBBS, MS General Surgery) for gallbladder stones, hernia repair, piles, fissure, fistula, and emergency appendicitis at ₹100 OPD.",
    metaDescription: "General & laparoscopic surgery at SCHARI, Dehradun Road, Saharanpur: hernia, gallbladder stones, appendicitis, piles & fissures. ₹100 surgical OPD.",
    hindiSummary: "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के जनरल सर्जरी विभाग में हर्निया, पित्त की पथरी (गॉलब्लैडर स्टोन), अपेंडिक्स, बवासीर (पाइल्स) और फिशर का परामर्श उपलब्ध है। ज़रूरत होने पर दूरबीन (लेप्रोस्कोपिक) या ओपन सर्जरी की जाती है। OPD फीस ₹100 है।",
    discount: "₹100 OPD",
    icon: Activity,
    images: [
      // 'https://images.unsplash.com/photo-1619901399360-9c8a7d4e68ec?q=80&w=1170&auto=format&fit=crop',
      // 'https://plus.unsplash.com/premium_photo-1664304348972-8deac29e27c8?q=80&w=1016&auto=format&fit=crop'
      '/services/general_surgery_saharanpurCharitable_hospital.jpg',
      '/services/general-surgery-department-saharanpur-charitable-hospital.jpg'
    ],
    tags: ["Laparoscopy", "Hernia Repair", "Appendectomy"],
    doctor: {
      name: "Dr. Ratnakar",
      title: "Chief Laparoscopic & General Surgeon",
      qualification: "MBBS, MS (General Surgery)",
      experience: "10+ Years Surgical Excellence",
      philosophy: "Precision surgery with minimal scars and rapid patient mobilization.",
      image: "/doctors/dr_ratnakar_general_surgery.jpeg",
      badge: "LEAD SURGEON",
      url:"/doctor/dr-ratnakar"
    },
    problems: [
    {
    id: "01",
    slug: "hernia-gallstones",
    track: "Abdominal",
    title: "Hernia & Gallstones",
    description: "Advanced single-incision laparoscopic corrections.",
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop",
    metaDescription: "Hernia assessment and repair options (open or laparoscopic) in Saharanpur at SCHARI General Surgery, Dehradun Road. ₹100 surgical OPD.",
    faqs: [
      {
        question: "When is a hernia an emergency?",
        answer: "A hernia that becomes hard, tender, or cannot be pushed back, especially with vomiting, needs emergency care.",
      },
      {
        question: "How is a hernia treated?",
        answer: "Hernias are generally treated with surgical repair, which may be done by open or laparoscopic methods, often using a mesh. Suitability depends on your condition and the surgeon's assessment.",
      },
    ],
    symptoms: [
      "A bulge or lump in the groin or abdomen",
      "Discomfort that increases when coughing or lifting",
      "Pain in the upper right abdomen after fatty meals",
      "Nausea or vomiting",
      "Bloating or indigestion",
    ],
    content: [
      {
        heading: "What Are a Hernia and Gallstones?",
        body: "A hernia occurs when an organ or tissue pushes through a weak area of the abdominal wall, forming a bulge. Gallstones are hard deposits that form in the gallbladder and may cause pain or blockage.",
      },
      {
        heading: "Common Causes and Risk Factors",
        body: "Hernias may be linked to heavy lifting, chronic cough, constipation, obesity, or previous surgery. Gallstones are more common with obesity, rapid weight loss, a family history, and in women.",
      },
      {
        heading: "Symptoms You Should Not Ignore",
        body: "A hernia that becomes hard, tender, or cannot be pushed back, especially with vomiting, needs emergency care. Severe abdominal pain with fever or yellowing of the eyes with gallstones also needs urgent attention.",
      },
      {
        heading: "How Are They Diagnosed?",
        body: "A surgeon examines the area and may advise an ultrasound scan. Gallstones are commonly confirmed on ultrasound, and hernias are often diagnosed on examination.",
      },
      {
        heading: "Treatment Options",
        body: "Hernias are generally treated with surgical repair, which may be done by open or laparoscopic methods, often using a mesh. Gallstones that cause symptoms are commonly treated by laparoscopic removal of the gallbladder. Suitability depends on your condition.",
      },
      {
        heading: "When Should You Consult a Surgeon?",
        body: "Consult a surgeon if you notice a new or growing lump, repeated pain after meals, or discomfort that interferes with daily life. Early assessment can prevent complications.",
      },
    ],
   
  },
  {
    id: "02",
    slug: "piles-fissures",
    track: "Proctology",
    title: "Piles & Fissures",
    description:
      "Evaluation and surgical treatment of piles, fissures, and related anorectal conditions.",
    img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1000&auto=format&fit=crop",
    metaDescription: "Piles and anal fissure evaluation and treatment in Saharanpur, from diet and medicines to procedures when needed. SCHARI General Surgery, ₹100 OPD.",
    faqs: [
      {
        question: "Should bleeding while passing stool always be checked?",
        answer: "Yes. Although piles are a common cause, other conditions need to be ruled out, especially if bleeding persists or you notice a change in bowel habits.",
      },
      {
        question: "Can piles and fissures be treated without surgery?",
        answer: "Early or mild cases often improve with a high-fiber diet, plenty of water, and prescribed medicines or creams. When symptoms persist or are advanced, procedures such as banding, laser treatment, or surgery may be considered.",
      },
    ],
    symptoms: [
      "Bright red blood while passing stool",
      "Pain during or after bowel movements",
      "Itching or irritation around the anus",
      "A lump or swelling near the anus",
      "Constipation or straining",
    ],
    content: [
      {
        heading: "What Are Piles and Fissures?",
        body: "Piles (hemorrhoids) are swollen blood vessels in or around the anus that can cause bleeding and discomfort. An anal fissure is a small tear in the lining of the anus that causes sharp pain during bowel movements.",
      },
      {
        heading: "Common Causes",
        body: "Constipation, straining, a low-fiber diet, sitting for long periods, pregnancy, and chronic diarrhea can contribute. Improving bowel habits is often the first step in treatment.",
      },
      {
        heading: "Do Not Ignore Rectal Bleeding",
        body: "Bleeding while passing stool should always be checked by a doctor. Although piles are a common cause, other conditions need to be ruled out, especially if bleeding persists or you notice a change in bowel habits.",
      },
      {
        heading: "How Are They Diagnosed?",
        body: "A doctor will take your history and do a gentle examination. In some cases a short scope examination or other tests may be advised.",
      },
      {
        heading: "Treatment Options",
        body: "Early or mild cases often improve with a high-fiber diet, plenty of water, and prescribed medicines or creams. When symptoms persist or are advanced, procedures such as banding, laser treatment, or surgery may be considered by your surgeon.",
      },
      {
        heading: "When Should You Consult a Surgeon?",
        body: "Consult a doctor if you have bleeding, ongoing pain, a lump near the anus, or symptoms that do not improve with simple measures. There is no need to feel embarrassed; these conditions are very common and treatable.",
      },
    ],
  },
  {
    id: "03",
    slug: "appendicitis",
    track: "Laparoscopy",
    title: "Appendicitis",
    description:
      "Evaluation and surgical treatment planning for appendicitis, including laparoscopic approaches when appropriate.",
    img: "https://images.unsplash.com/photo-1619901399360-9c8a7d4e68ec?q=80&w=1170&auto=format&fit=crop",
    metaDescription: "Appendicitis evaluation and appendix removal (laparoscopic or open) in Saharanpur at SCHARI, Dehradun Road, with 24/7 emergency. ₹100 surgical OPD.",
    faqs: [
      {
        question: "Why is appendicitis treated as an emergency?",
        answer: "If the appendix bursts, infection can spread inside the abdomen and become life-threatening. Do not wait or self-medicate with painkillers if you suspect appendicitis; go to a hospital promptly.",
      },
      {
        question: "How is appendicitis treated?",
        answer: "Appendicitis is most often treated by removing the appendix (appendectomy), by laparoscopic (keyhole) or open surgery depending on the case.",
      },
    ],
    symptoms: [
      "Pain starting near the navel and moving to the lower right abdomen",
      "Loss of appetite",
      "Nausea or vomiting",
      "Low-grade fever",
      "Pain that worsens with movement or coughing",
    ],
    content: [
      {
        heading: "What Is Appendicitis?",
        body: "Appendicitis is inflammation of the appendix, a small pouch attached to the large intestine. It usually needs prompt medical attention because the appendix can burst if left untreated.",
      },
      {
        heading: "Symptoms to Watch For",
        body: "Typical symptoms include abdominal pain that starts around the navel and shifts to the lower right side, along with loss of appetite, nausea, and fever. Pain can become severe within hours.",
      },
      {
        heading: "Why Is It an Emergency?",
        body: "If the appendix bursts, infection can spread inside the abdomen and become life-threatening. Do not wait or self-medicate with painkillers if you suspect appendicitis; go to a hospital promptly.",
      },
      {
        heading: "How Is It Diagnosed?",
        body: "A surgeon examines the abdomen and may order blood tests and an ultrasound or CT scan to confirm the diagnosis and rule out other causes of abdominal pain.",
      },
      {
        heading: "Treatment Options",
        body: "Appendicitis is most often treated by removing the appendix (appendectomy). This may be done by laparoscopic (keyhole) or open surgery depending on the case. Your surgeon will advise the best approach.",
      },
      {
        heading: "Recovery After Surgery",
        body: "Recovery time varies with the type of surgery and how advanced the infection was. Your surgeon will give instructions on diet, wound care, activity, and follow-up.",
      },
    ],
  },
  {
    id: "04",
    slug: "gallbladder-surgery",
    track: "Abdominal Surgery",
    title: "Gallbladder Surgery",
    description:
      "Assessment and treatment options for symptomatic gallstones and gallbladder conditions.",
    img: "/services/Gallblader.jpeg",
    metaDescription: "Gallbladder stone (gallstone) assessment and laparoscopic gallbladder removal in Saharanpur at SCHARI General Surgery, Dehradun Road. ₹100 OPD.",
    faqs: [
      {
        question: "Do all gallstones need surgery?",
        answer: "No. Surgery is usually considered when gallstones cause repeated pain, inflammation, infection, or complications such as bile duct blockage. Stones without symptoms are often only monitored.",
      },
      {
        question: "What is laparoscopic gallbladder removal?",
        answer: "Laparoscopic cholecystectomy removes the gallbladder through small incisions with a camera. Compared with open surgery, it generally involves smaller scars and a shorter hospital stay, though suitability depends on the patient.",
      },
    ],
    symptoms: [
      "Sudden pain in the upper right or middle abdomen",
      "Pain spreading to the back or right shoulder",
      "Nausea and vomiting after meals",
      "Fever with abdominal pain",
      "Yellowing of the skin or eyes",
    ],
    content: [
      {
        heading: "What Does the Gallbladder Do?",
        body: "The gallbladder stores bile, a fluid that helps digest fats. When stones form or the gallbladder becomes inflamed, it can cause episodes of pain and digestive problems.",
      },
      {
        heading: "When Is Surgery Needed?",
        body: "Surgery is usually considered when gallstones cause repeated pain, inflammation (cholecystitis), infection, or complications such as blockage of the bile duct. Not all gallstones need surgery; stones without symptoms are often only monitored.",
      },
      {
        heading: "Symptoms You Should Not Ignore",
        body: "Severe constant abdominal pain, fever with chills, or yellowing of the skin and eyes needs urgent medical assessment, as these can signal a serious gallbladder or bile duct problem.",
      },
      {
        heading: "Laparoscopic Gallbladder Removal",
        body: "The most common operation is laparoscopic cholecystectomy, done through small incisions with a camera. Compared with open surgery, it generally involves smaller scars and a shorter hospital stay, though suitability depends on the patient.",
      },
      {
        heading: "Life After Gallbladder Removal",
        body: "Most people return to normal activities and eating after recovery. Your surgeon will advise on diet, wound care, and when to resume work and exercise.",
      },
    ],
  },
    ],
       why: {
    title: "Why Choose Our Surgical Unit",
    subtitle: "Safe, modern surgery with a focus on faster recovery",
    points: [
      "Senior surgeon with over 10+ years of surgical experience (MBBS, MS General Surgery)",
      "Minimally invasive laparoscopic options where appropriate",
      "Clear advice on whether you need surgery or can be treated without it",
      "Complete care from diagnosis and surgery to follow-up",
    ],
  },
  steps: {
    title: "3 Easy Steps to Your Treatment",
    items: [
      {
        title: "Book Your Appointment Online",
        description:
          "Choose a convenient date and time using the form on this page.",
      },
      {
        title: "Consult Your Surgeon",
        description:
          "Your surgeon examines you, reviews your reports, and advises the tests you need.",
      },
      {
        title: "Plan Your Treatment",
        description:
          "Receive a clear plan with treatment options, timing, and recovery guidance.",
      },
    ],
  },
  testimonials: [], // add real patient reviews here
    faqs: [
      {
        question: "Who is the lead laparoscopic and general surgeon at Saharanpur Charitable Hospital?",
        answer: "Dr. Ratnakar (MBBS, MS General Surgery) is the Chief Laparoscopic & General Surgeon at SCHARI. With over 10 years of surgical experience, he specializes in laparoscopic cholecystectomy (gallbladder stones), hernia repairs, appendicitis, and proctology treatments (piles, fissures, and fistula).",
      },
      {
        question: "What is the consultation fee for the surgery OPD?",
        answer: "The surgical consultation fee is ₹100 for a new visit and ₹50 for a repeat consultation within 7 days. Pre-surgical ultrasound and laboratory diagnostics are provided in-house at subsidized rates.",
      },
      {
        question: "What are the benefits of laparoscopic (keyhole) surgery over open surgery?",
        answer: "Laparoscopic surgery involves small incisions, minimal blood loss, significantly reduced post-operative pain, lower risk of wound infection, and faster return to normal daily activities. Most patients are discharged within 24 to 48 hours.",
      },
      {
        question: "Are surgeries covered under Ayushman Bharat PM-JAY and cashless health insurance?",
        answer: "Yes. Saharanpur Charitable Hospital is impaneled for Ayushman Bharat PM-JAY and major private cashless health insurances. We also offer fixed, affordable cash packages with zero hidden fees.",
      },
      {
        question: "How is emergency appendicitis or acute surgical pain handled?",
        answer: "SCHARI operates 24/7 round-the-clock emergency casualty and surgical triage. Emergency appendectomy, trauma stabilization, and acute abdominal pain management are available at all times.",
      },
    ]
  },
  // {
  //   id: 6,
  //   slug: "urology",
  //   title: "Urology",
  //   subtitle: "Advanced Urological Care",
  //   description: "Specialized urological treatments utilizing minimally invasive endoscopic and laser stone removal technologies.",

  //    doctorSlug: "dr-ratnakar",
    

    
    
  //   discount: "15% OFF",
  //   icon: Activity,
  //   images: [
  //     'https://images.unsplash.com/photo-1559757175-9e351c9a1301?w=600&auto=format&fit=crop',
  //     'https://images.unsplash.com/photo-1559757175-0828e13882ed?w=600&auto=format&fit=crop'
  //   ],
  //   tags: ["Kidney Stones", "Prostate Care", "Laser Surgery"],
  //   doctor: {
  //     name: "Dr. Puneet Singhal, M.Ch",
  //     title: "Consultant Urologist & Transplant Surgeon",
  //     qualification: "MS Surgery, M.Ch Urology (AIIMS)",
  //     experience: "12+ Years Urological Care",
  //     philosophy: "Advanced laser solutions for kidney stones and prostate health with painless recovery.",
  //     image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
  //     badge: "UROLOGY SPECIALIST"
  //   },
  //   problems: [
  //   {
  //   id: "01",
  //   slug: "kidney-stones",
  //   track: "Endourology",
  //   title: "Kidney Stones (RIRS/PCNL)",
  //   description:
  //     "Laser-assisted stone treatment through minimally invasive techniques.",
  //   img: "https://plus.unsplash.com/premium_photo-1681967162693-4ad328adef4f?q=80&w=1152&auto=format&fit=crop",
  //   symptoms: [
  //     "Severe pain in the side or back that comes in waves",
  //     "Pain that spreads to the lower abdomen or groin",
  //     "Blood in the urine",
  //     "Nausea or vomiting",
  //     "Burning or frequent urination",
  //   ],
  //   content: [
  //     {
  //       heading: "What Are Kidney Stones?",
  //       body: "Kidney stones are hard mineral deposits that form inside the kidneys. They may stay in the kidney or travel down the urinary tract, causing pain, bleeding, or blockage.",
  //     },
  //     {
  //       heading: "Common Causes",
  //       body: "Not drinking enough water, a diet high in salt or certain foods, family history, some medical conditions, and repeated urinary infections can all contribute to stone formation.",
  //     },
  //     {
  //       heading: "Symptoms You Should Not Ignore",
  //       body: "Severe pain with fever or chills, vomiting that does not stop, or being unable to pass urine needs urgent medical attention, as it may signal infection or blockage.",
  //     },
  //     {
  //       heading: "How Are Kidney Stones Diagnosed?",
  //       body: "A urologist reviews your symptoms and may advise urine tests, an ultrasound, or a CT scan to find the size and location of the stone.",
  //     },
  //     {
  //       heading: "Treatment Options",
  //       body: "Small stones may pass with fluids and medicines. Larger or troublesome stones may need procedures such as shock wave lithotripsy, RIRS (retrograde intrarenal surgery) using a flexible scope and laser, or PCNL (percutaneous nephrolithotomy) for large stones. Your urologist will advise what suits you.",
  //     },
  //     {
  //       heading: "Preventing Stones from Coming Back",
  //       body: "Drinking plenty of water, limiting salt, and following dietary advice based on your stone type can lower the chance of recurrence. Follow-up tests may be advised.",
  //     },
  //   ],
    
  // },
  // {
  //   id: "02",
  //   slug: "bph-prostate-health",
  //   track: "Prostate",
  //   title: "BPH & Prostate Health",
  //   description:
  //     "Evaluation and treatment options for benign prostate enlargement.",
  //   img: "https://plus.unsplash.com/premium_photo-1681967162693-4ad328adef4f?q=80&w=1152&auto=format&fit=crop",
  //   symptoms: [
  //     "Weak or slow urine stream",
  //     "Needing to urinate often, especially at night",
  //     "Feeling the bladder is not completely empty",
  //     "Difficulty starting urination",
  //     "Sudden urge to urinate",
  //   ],
  //   content: [
  //     {
  //       heading: "What Is BPH?",
  //       body: "Benign prostatic hyperplasia (BPH) is a non-cancerous enlargement of the prostate gland that commonly occurs as men get older. It can press on the urine pipe and cause urinary symptoms.",
  //     },
  //     {
  //       heading: "Why Does It Matter?",
  //       body: "Untreated BPH can lead to repeated urinary infections, bladder stones, or the sudden inability to pass urine. Treating symptoms early improves comfort and protects the bladder and kidneys.",
  //     },
  //     {
  //       heading: "When to Seek Urgent Care",
  //       body: "If you cannot pass urine at all, have severe lower abdominal pain, or see blood in the urine with fever, get medical help immediately.",
  //     },
  //     {
  //       heading: "How Is BPH Evaluated?",
  //       body: "A urologist will ask about symptoms and examine you. Tests may include urine tests, a PSA blood test, an ultrasound, and a urine flow test.",
  //     },
  //     {
  //       heading: "Treatment Options",
  //       body: "Treatment depends on how much the symptoms bother you. Options include lifestyle changes, medicines to relax the prostate or reduce its size, and surgical procedures such as TURP or laser enucleation when medicines are not enough.",
  //     },
  //   ],
  // },
  // {
  //   id: "03",
  //   slug: "urinary-tract-problems",
  //   track: "Urinary Health",
  //   title: "Urinary Tract Problems",
  //   description:
  //     "Evaluation of urinary discomfort, frequent urination, and other urinary symptoms.",
  //   img: "https://plus.unsplash.com/premium_photo-1681967162693-4ad328adef4f?q=80&w=1152&auto=format&fit=crop",
  //   symptoms: [
  //     "Burning sensation while urinating",
  //     "Frequent or urgent need to urinate",
  //     "Cloudy or foul-smelling urine",
  //     "Lower abdominal or pelvic pain",
  //     "Blood in the urine",
  //   ],
  //   content: [
  //     {
  //       heading: "What Are Urinary Tract Problems?",
  //       body: "These include infections of the bladder or kidneys, bladder irritation, difficulty passing urine, and other conditions affecting how urine is stored and passed.",
  //     },
  //     {
  //       heading: "Common Causes",
  //       body: "Bacterial infection is a common cause. Others include kidney stones, an enlarged prostate, narrowing of the urine pipe, diabetes, and not drinking enough fluids.",
  //     },
  //     {
  //       heading: "Symptoms You Should Not Ignore",
  //       body: "Fever with chills, pain in the back or side, vomiting, or blood in the urine needs prompt assessment, as the infection may have reached the kidneys.",
  //     },
  //     {
  //       heading: "How Is the Cause Found?",
  //       body: "A urologist may order a urine test and culture, blood tests, an ultrasound, or other tests to find the cause, especially if infections keep coming back.",
  //     },
  //     {
  //       heading: "Treatment and Prevention",
  //       body: "Infections are usually treated with antibiotics chosen after testing. Drinking enough water, not holding urine for long, and treating underlying causes help prevent recurrence.",
  //     },
  //   ],
  // },
  // {
  //   id: "04",
  //   slug: "prostate-enlargement",
  //   track: "Men’s Health",
  //   title: "Prostate Enlargement",
  //   description:
  //     "Assessment and management options for urinary symptoms associated with an enlarged prostate.",
  //   img: "https://plus.unsplash.com/premium_photo-1681967162693-4ad328adef4f?q=80&w=1152&auto=format&fit=crop",
  //   symptoms: [
  //     "Waking up several times at night to urinate",
  //     "Urine stream that stops and starts",
  //     "Dribbling after urinating",
  //     "Straining to pass urine",
  //     "Repeated urinary infections",
  //   ],
  //   content: [
  //     {
  //       heading: "Understanding Prostate Enlargement",
  //       body: "The prostate gland sits below the bladder and surrounds the urine pipe. As it grows with age, it can narrow the pipe and make urination difficult.",
  //     },
  //     {
  //       heading: "Who Is at Risk?",
  //       body: "Prostate enlargement is very common in men over 50 and becomes more common with age. A family history may also increase the chance of developing symptoms.",
  //     },
  //     {
  //       heading: "Diagnostic Evaluation",
  //       body: "Evaluation may include a symptom score, physical examination, urine test, PSA blood test, ultrasound, and a urine flow test. A PSA test is discussed with your doctor along with its benefits and limits.",
  //     },
  //     {
  //       heading: "Management Options",
  //       body: "Mild symptoms may be managed with lifestyle changes such as reducing evening fluids and caffeine. Medicines are commonly used for moderate symptoms, and surgery such as TURP or laser procedures may be considered when other treatment is not enough.",
  //     },
  //     {
  //       heading: "When Should You Consult a Urologist?",
  //       body: "See a urologist if urinary symptoms affect your sleep or daily life, you have repeated infections, or you notice blood in the urine. Inability to pass urine is an emergency.",
  //     },
  //   ],
  // },
  //   ],
  //   faqs: [
  //     {
  //       question: "What conditions does a urologist treat?",
  //       answer: "Urologists treat conditions involving the urinary tract and male reproductive system, including kidney stones, prostate problems, and urinary difficulties."
  //     },
  //     {
  //       question: "What are the common symptoms of kidney stones?",
  //       answer: "Symptoms may include severe pain in the side or back, blood in the urine, nausea, or painful urination. Severe pain with fever or difficulty passing urine requires urgent medical attention."
  //     },
  //     {
  //       question: "Do all kidney stones require surgery?",
  //       answer: "No. Treatment depends on the stone's size, location, symptoms, and complications. Some stones pass naturally, while others need medical or procedural treatment."
  //     },
  //     {
  //       question: "What is an enlarged prostate?",
  //       answer: "Benign prostate enlargement can cause frequent urination, a weak urine stream, or difficulty emptying the bladder. A urologist can assess symptoms and discuss treatment options."
  //     },
  //     {
  //       question: "When should I consult a urologist?",
  //       answer: "Consider a consultation for recurring urinary symptoms, blood in the urine, suspected kidney stones, or persistent difficulty passing urine. Inability to urinate requires urgent medical care."
  //     }
  //   ]
  // }
];

export function getServiceBySlug(slug: string) {
  return servicesData.find((s) => s.slug === slug);
}
  