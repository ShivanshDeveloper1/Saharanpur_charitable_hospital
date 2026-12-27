
import { Bone, User, Baby, Stethoscope, Activity } from 'lucide-react';

export interface ProblemContentLink {
  text: string;
  href: string;
}

export interface ProblemContent {
  heading: string;
  body: string;
  inlineLinks?: ProblemContentLink[];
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
  hindiSummary?: string;
  relatedProcedureSlugs?: string[];
  img: string;
  keywords?: string[];
  symptoms?: string[];
  content?: ProblemContent[];
  faqs?: ProblemFaq[];
}

export interface ServiceHighlight {
  label: string;
  value: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  h1: string;
  subtitle: string;
  description: string;
  introDetails: string;
  discount: string;
  icon?: any;
  images: string[];
  tags: string[];
  keywords?: string[];
  hindiSummary?: string;
  metaDescription?: string;
  doctorSlug?: string;
  doctorSlugs: string[];
  highlights: ServiceHighlight[];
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
    slug: "orthopaedics",
    title: "Orthopaedics and Joint Replacement",
    seoTitle: "Orthopaedic Hospital in Saharanpur – Knee, Hip & Fracture Care",
    h1: "Orthopaedic Hospital in Saharanpur",
    subtitle: "Bone, Joint & Spine Care",
    keywords: [],
    doctorSlug: "dr-saamarthya-gupta",
    doctorSlugs: ["dr-saamarthya-gupta", "dr-himanshu-verma"],
    description:
      "Consult an orthopaedic doctor in Saharanpur for adult bone, joint, and spine conditions — including knee and hip replacement surgery, osteoarthritis, ACL/PCL ligament injuries, fractures, plaster casts, and back pain. Orthopaedics OPD runs Monday to Saturday (closed Sunday), supported by 24/7 hospital, emergency, and surgical services.",
    introDetails:
      "Consult Dr. Saamarthya Gupta in morning OPD (11:00 AM–2:00 PM) or Dr. Himanshu Verma in evening OPD (5:00 PM–7:00 PM), Monday to Saturday. Pathology, digital X-ray, ECG, and ultrasound are available in-house, with most reports issued the same day, alongside operating theatres, inpatient beds, physiotherapy support, and three meals a day at no charge for every admitted patient. Located on Dehradun Road, the hospital serves patients from Saharanpur, Deoband, Behat, Nakur, Gangoh, Rampur Maniharan, Chhutmalpur, and Roorkee.",
    metaDescription:
      "Knee & hip replacement, arthritis, fractures & ligament care at Saharanpur Charitable Hospital. ₹100 OPD, Ayushman Bharat & free meals for patients.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के हड्डी एवं जोड़ रोग (ऑर्थोपेडिक्स) विभाग में हड्डी के डॉक्टर उपलब्ध हैं। यहाँ घुटने व कूल्हे के दर्द, घुटने व कूल्हे का रिप्लेसमेंट, ऑस्टियोआर्थराइटिस, लिगामेंट चोट (ACL/PCL), हड्डी टूटने (फ्रैक्चर), प्लास्टर, स्पोर्ट्स इंजरी और कमर दर्द का परामर्श व उपचार उपलब्ध है। इन-हाउस पैथोलॉजी, डिजिटल एक्स-रे, ECG और अल्ट्रासाउंड की सुविधा है और अधिकांश रिपोर्ट उसी दिन मिल जाती हैं। OPD सोमवार से शनिवार (रविवार बंद): डॉ. सामर्थ्य गुप्ता (सुबह 11:00–2:00) और डॉ. हिमांशु वर्मा (शाम 5:00–7:00); इमरजेंसी व सर्जिकल सेवाएँ 24×7 उपलब्ध हैं। पहली OPD फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है।",
    discount: "₹100 First Visit",
    highlights: [
      { label: "First Visit OPD", value: "₹100" },
      { label: "Follow-Up (7 Days)", value: "₹50" },
      { label: "OPD Timings", value: "11 AM–2 PM & 5–7 PM" },
      { label: "Diagnostics", value: "In-House Digital X-Ray" },
    ],
    images: [
      "/services/saharanpur_charitable_hospital_orthopedic_department.jpg",
      "/services/orthopedic_service_saharanpur_charitable_hospital.jpg"
    ],
    tags: ["Joint Replacement", "Arthroscopy", "Fracture & Spine Care"],
  problems: [
  {
    id: "01",
    slug: "knee-pain-arthritis",
    track: "Reconstructive",
    keywords: [],
    title: "Knee Pain & Osteoarthritis",
    description:
      "Assessment and treatment options for knee pain, swelling, stiffness, and osteoarthritis in Saharanpur. Care depends on clinical examination, X-ray findings, and individual needs.",
    metaDescription:
      "Knee pain and osteoarthritis treatment in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. Digital X-ray, physiotherapy & knee replacement. ₹100 OPD.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) में घुटने के दर्द, सूजन, अकड़न और ऑस्टियोआर्थराइटिस की जांच व उपचार उपलब्ध है। इन-हाउस डिजिटल एक्स-रे, फिजियोथेरेपी और आवश्यकता होने पर नी रिप्लेसमेंट परामर्श मिलता है। ऑर्थोपेडिक OPD सुबह 11:00–2:00 व शाम 5:00–7:00 बजे; पहली फीस ₹100।",
    relatedProcedureSlugs: [
      "total-knee-replacement",
      "partial-knee-replacement",
      "joint-aspiration-injection",
      "diagnostic-arthroscopy",
    ],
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
        body: "Knee pain can develop due to an injury, overuse, inflammation, or age-related changes in the joint. Knee osteoarthritis occurs when the protective cartilage gradually wears down, causing pain, stiffness, swelling, and difficulty with everyday activities. If knee pain is affecting your ability to walk, climb stairs, or sleep comfortably, an orthopaedic assessment can help identify the cause.",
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
        body: "An orthopaedic doctor may review your symptoms, medical history, walking pattern, and knee movement. X-rays may be recommended to assess arthritis and joint damage, while other imaging tests may be considered when an injury or soft-tissue problem is suspected. Diagnosis helps determine which treatment options are appropriate for you.",
      },
      {
        heading: "Knee Pain and Arthritis Treatment Options",
        body: "Treatment may include activity modification, prescribed medication, physiotherapy, appropriate exercises, or selected injections when clinically suitable. For advanced knee arthritis that continues to cause significant pain and restrict daily activities despite appropriate non-surgical treatment, knee replacement surgery may be considered. Surgery is not necessary for every patient, and the decision should follow an individual orthopaedic evaluation.",
        inlineLinks: [
          {
            text: "knee replacement surgery",
            href: "/procedure/total-knee-replacement",
          },
        ],
      },
      {
        heading: "When Should You Consult a Knee Pain Specialist?",
        body: "Consider consulting an orthopaedic specialist if knee pain keeps returning, walking becomes difficult, swelling persists, or medication and home care are not providing adequate relief. Dr. Saamarthya Gupta can assess knee pain and arthritis concerns at Charitable Hospital in Saharanpur and discuss suitable next steps.",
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
          "An orthopaedic specialist can assess persistent or severe knee pain, identify its likely cause, and discuss suitable treatment options. You can book an orthopaedic consultation at Charitable Hospital in Saharanpur for an individual evaluation.",
      },
      {
        question: "Can knee arthritis be treated without surgery?",
        answer:
          "Yes. Depending on the severity of arthritis, treatment may include physiotherapy, appropriate exercises, activity modification, and medication prescribed by a doctor. Knee replacement may be considered when advanced arthritis causes significant disability despite suitable non-surgical care.",
      },
      {
        question: "When should I consider knee replacement surgery?",
        answer:
          "Knee replacement may be considered when advanced joint damage causes persistent pain and limits walking, sleep, or everyday activities despite appropriate non-surgical treatment. An orthopaedic specialist can assess whether it is suitable for you.",
      },
      {
        question: "What is the starting price for total knee replacement in Saharanpur?",
        answer:
          "The starting price for total knee replacement at Charitable Hospital is ₹1 lakh. The final cost varies with clinical needs, the treatment plan, and the equipment or implant selected, including Indian-made or imported options.",
      },
      {
        question: "Can I consult an orthopaedic doctor if knee pain has lasted for years?",
        answer:
          "Yes. Long-standing knee pain should be evaluated to identify the cause and assess available treatments. Bring any previous X-rays, MRI scans, prescriptions, or medical reports to your consultation if available.",
      },
    ],
  },


  {
    id: "02",
    slug: "ligament-tears",
    track: "Sports Injury",
    title: "Ligament Tears (ACL/PCL) & Sports Injuries",
    keywords: [],
    description:
      "Assessment and treatment options for ACL/PCL ligament tears, meniscus injuries, ankle sprains, and shoulder or joint sports injuries in Saharanpur.",
    metaDescription:
      "ACL/PCL ligament tear & sports injury care in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. Arthroscopy evaluation and rehabilitation. ₹100 OPD.",
    hindiSummary:
      "खेल या चोट के कारण घुटने के लिगामेंट (ACL/PCL), मेनिस्कस टियर, टखने की मोच और कंधे की चोट का परामर्श सहारनपुर चैरिटेबल हॉस्पिटल में उपलब्ध है। जांच के अनुसार दवा, फिजियोथेरेपी या आर्थ्रोस्कोपिक सर्जरी की सलाह दी जाती है। पहली OPD फीस ₹100 है।",
    relatedProcedureSlugs: [
      "operative-arthroscopy",
      "diagnostic-arthroscopy",
      "knee-ankle-strapping",
      "tendon-repair-lengthening",
    ],
    img: "/services/sports-injury-acl-assessment-saharanpur.jpg",
    symptoms: [
      "A popping sound at the time of injury",
      "Rapid swelling within the first few hours after a sports or exercise injury",
      "Knee feeling unstable, locking, or giving way",
      "Difficulty putting full weight on the leg or limited range of motion",
      "Shoulder pain while lifting or throwing, or an ankle that repeatedly rolls",
    ],
    content: [
      {
        heading: "What Are ACL, PCL, and Common Sports Injuries?",
        body: "The anterior cruciate ligament (ACL) and posterior cruciate ligament (PCL) help stabilise the knee. Along with meniscus tears, ankle ligament sprains, shoulder injuries, hamstring strains, and tennis or golfer's elbow, these injuries can occur during sports, gym workouts, sudden changes of direction, falls, or road accidents.",
      },
      {
        heading: "What to Do in the First Few Days",
        body: "For a fresh injury, rest the joint, apply ice in short sessions, use gentle compression, and keep the limb raised when possible. Avoid forcing movement through sharp pain, and do not take painkillers without medical advice. Seek same-day assessment if you cannot bear weight, the joint looks deformed, swelling is rapid, or you felt a pop with immediate instability.",
      },
      {
        heading: "How Ligament and Sports Injuries Are Diagnosed",
        body: "An orthopaedic specialist reviews how the injury happened and examines joint stability, movement, and swelling. X-rays may help rule out associated bone fractures, while an MRI may be recommended to evaluate ligament, meniscus, or tendon damage. Bring previous scans or reports if available.",
      },
      {
        heading: "Treatment Options & Arthroscopic Reconstruction",
        body: "Treatment depends on the injury, stability, and your activity goals. Many sports injuries and partial tears improve with physiotherapy, strengthening exercises, activity modification, and prescribed medication or bracing. Selected patients with significant instability or combined injuries may be considered for arthroscopic keyhole surgery or ligament reconstruction, followed by structured rehabilitation.",
        inlineLinks: [
          {
            text: "arthroscopic keyhole surgery",
            href: "/procedure/operative-arthroscopy",
          },
        ],
      },
      {
        heading: "Recovery and Returning to Sport",
        body: "Recovery varies with the injury and treatment plan. For ACL reconstruction, rehabilitation commonly spans several months before returning to pivoting sports. Return to training should be guided by strength, stability, and clearance from your treating orthopaedic team.",
      },
      {
        heading: "Disclaimer",
        body: "This page is general information and not medical advice. Please consult a qualified doctor about your own condition.",
      },
    ],
    faqs: [
      {
        question: "Does every ACL tear or sports injury require surgery?",
        answer:
          "No. Many sports injuries and some ACL injuries can be managed without surgery through physiotherapy, strengthening, and activity modification. Surgery is considered when instability, locking, or associated structural damage requires it.",
      },
      {
        question: "What is arthroscopy?",
        answer:
          "Arthroscopy is a keyhole procedure using a small camera and instruments through tiny incisions to assess or treat selected joint problems. Suitability, risks, and recovery are discussed individually with your orthopaedic surgeon.",
      },
      {
        question: "Can I walk with a torn ACL?",
        answer:
          "Some people can walk after an ACL tear while others experience pain, swelling, or giving way. Being able to walk does not rule out a significant ligament or meniscus injury, so an orthopaedic examination is advisable.",
      },
      {
        question: "What should I bring to my consultation?",
        answer:
          "Bring any previous X-rays, MRI scans, prescriptions, and medical reports along with details of how and when the injury occurred.",
      },
    ],
  },

  {
    id: "03",
    slug: "fractures-trauma",
    track: "Trauma Care",
    keywords: [],
    title: "Fractures & Trauma",
    description:
      "Evaluation, plaster immobilisation, closed reduction, and surgical fracture fixation for bone injuries and orthopaedic trauma in Saharanpur.",
    metaDescription:
      "Bone fracture & trauma care in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. 24-hour emergency, digital X-ray, plaster & fracture fixation. ₹100 OPD.",
    hindiSummary:
      "गिरने या सड़क दुर्घटना से हड्डी टूटने (फ्रैक्चर), जोड़ खिसकने और ट्रॉमा के लिए सहारनपुर चैरिटेबल हॉस्पिटल में 24×7 इमरजेंसी, इन-हाउस डिजिटल एक्स-रे, प्लास्टर (ऊपर व नीचे के घुटने का प्लास्टर सहित) और सर्जिकल फिक्सेशन की सुविधा उपलब्ध है।",
    relatedProcedureSlugs: [
      "long-bone-orif",
      "closed-fracture-reduction-pop",
      "closed-reduction-dislocation",
      "above-knee-full-plaster",
      "below-knee-full-plaster",
      "colles-wrist-fracture-cast",
    ],
    img: "/services/orthopedic_service_saharanpur_charitable_hospital.jpg",
    symptoms: [
      "Severe pain after a fall, road accident, or direct impact",
      "Visible deformity, swelling, or bruising over a bone or joint",
      "Inability to bear weight or move the injured limb",
      "Numbness, tingling, or coldness in fingers or toes after injury",
      "Open wound over a suspected broken bone",
    ],
    content: [
      {
        heading: "What Is an Orthopaedic Fracture or Trauma Injury?",
        body: "A fracture is a partial or complete break in a bone caused by a fall, sports impact, road traffic accident, or weakened bone structure. Fractures can range from stable hairline cracks to displaced or open fractures requiring urgent surgical care.",
      },
      {
        heading: "Common Causes",
        body: "Road accidents, slips and falls at home or work, sports collisions, and age-related bone thinning (osteoporosis) are frequent causes of arm, wrist, leg, ankle, and hip fractures.",
      },
      {
        heading: "When to Seek Urgent Medical Care",
        body: "Come directly to the 24-hour emergency department for severe pain after trauma, visible limb deformity, an open wound over the bone, inability to walk or move the limb, or numbness and colour change in the fingers or toes.",
      },
      {
        heading: "How Fractures Are Assessed and Treated at Charitable Hospital",
        body: "Assessment begins with clinical examination and in-house digital X-ray, with most reports issued the same day. Stable fractures may be treated with splints or plaster casts, while displaced or unstable fractures may require closed reduction or internal fixation (plates, screws, nails, or wires) followed by physiotherapy. Treatment depends on individual examination and imaging findings.",
      },
      {
        heading: "Follow-Up & Bone Healing Monitoring",
        body: "Repeat clinical checks and follow-up X-rays help confirm bone alignment and healing before a cast is removed or full weight-bearing resumes. Bring your discharge summary and earlier X-rays to every follow-up visit.",
      },
    ],
    faqs: [
      {
        question: "Is X-ray available at the hospital for suspected fractures?",
        answer:
          "Yes. Saharanpur Charitable Hospital offers in-house digital X-ray, and most reports are issued the same day.",
      },
      {
        question: "What should I do if a fracture or accident happens at night?",
        answer:
          "Come directly to the 24-hour emergency and casualty department at Jail Chungi, Dehradun Road. No prior appointment is needed.",
      },
    ],
  },

  {
    id: "04",
    slug: "chronic-back-pain",
    track: "Spine Health",
    title: "Back Pain & Sciatica",
    keywords: [],
    description:
      "Assessment and personalised treatment options for persistent back pain, disc problems, and spinal conditions.",
    metaDescription:
      "Back pain, slipped disc & sciatica care in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. Non-surgical physiotherapy and spine consultations. ₹100 OPD.",
    hindiSummary:
      "लंबे समय से कमर दर्द, स्लिप डिस्क, साइटिका (पैर में दर्द या झनझनाहट) और रीढ़ से जुड़ी समस्याओं की जांच सहारनपुर चैरिटेबल हॉस्पिटल के ऑर्थोपेडिक्स विभाग में उपलब्ध है। अधिकांश मामलों में दवा व फिजियोथेरेपी से उपचार किया जाता है। पहली OPD फीस ₹100 है।",
    relatedProcedureSlugs: ["laminectomy-disc-excision"],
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
        body: "Consider a consultation if back pain lasts for several weeks, repeatedly returns, travels down your leg, or interferes with walking, work, or sleep. If you are searching for an orthopaedic doctor for chronic back pain or a slipped disc consultation in Saharanpur, Charitable Hospital can help you arrange an assessment to discuss the possible cause and appropriate next steps.",
      },
    ],
    faqs: [
      {
        question: "Which doctor should I consult for chronic back pain in Saharanpur?",
        answer:
          "A doctor experienced in musculoskeletal and spinal conditions can evaluate persistent back pain and determine whether further specialist care is needed. You can book an orthopaedic consultation at Charitable Hospital in Saharanpur to discuss your symptoms and treatment options.",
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
          "Costs depend on the cause of the pain and whether treatment involves consultation, investigations, physiotherapy, medication, procedures, or surgery. Contact Charitable Hospital for current charges and an estimate based on your needs.",
      },
    ],
  },

  {
    id: "05",
    slug: "hip-shoulder-pain",
    track: "Joint Care",
    title: "Hip & Shoulder Joint Pain",
    keywords: [],
    description:
      "Diagnosis and treatment options for persistent hip pain, shoulder pain, stiffness, and joint movement problems.",
    metaDescription:
      "Hip pain, frozen shoulder & joint stiffness care in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. X-ray, physiotherapy & joint advice. ₹100 OPD.",
    hindiSummary:
      "कूल्हे के दर्द, फ्रोजन शोल्डर, कंधा उठाने में कठिनाई और जोड़ों की अकड़न का परामर्श सहारनपुर चैरिटेबल हॉस्पिटल में उपलब्ध है। जांच के बाद फिजियोथेरेपी, दवा, इंजेक्शन या आवश्यकता होने पर जॉइंट रिप्लेसमेंट के विकल्प समझाए जाते हैं। पहली OPD फीस ₹100 है।",
    relatedProcedureSlugs: [
      "total-hip-replacement",
      "partial-hip-replacement",
      "total-shoulder-replacement",
      "femoral-neck-nail-plate-fixation",
    ],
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
        body: "Hip and shoulder pain can affect walking, lifting, dressing, sleeping, and other daily activities. Hip pain may be associated with osteoarthritis, avascular necrosis (AVN), tendon problems, or other joint conditions. Shoulder pain may arise from rotator cuff problems, frozen shoulder, bursitis, or repetitive strain. An accurate diagnosis helps determine the most suitable treatment.",
      },
      {
        heading: "Symptoms That May Indicate a Joint Problem",
        body: "Hip problems may cause groin pain, stiffness, discomfort while walking, or difficulty putting on shoes and socks. Shoulder conditions may cause pain when raising the arm, restricted movement, weakness, or discomfort at night. Persistent symptoms or a progressive loss of movement should be assessed by a medical professional.",
      },
      {
        heading: "How Are Hip and Shoulder Conditions Diagnosed?",
        body: "An orthopaedic specialist may ask about the location and duration of pain, examine joint movement and strength, and review your medical history. X-rays may help identify arthritis or bone changes, while ultrasound or MRI may be considered when tendon, ligament, or other soft-tissue problems are suspected.",
      },
      {
        heading: "Non-Surgical Treatment for Hip and Shoulder Pain",
        body: "Depending on the diagnosis, treatment may include physiotherapy, guided exercises, activity modification, and medication prescribed by a doctor. Selected patients may be considered for injections when appropriate. Treatment is individualised, and not every joint condition requires surgery.",
      },
      {
        heading: "When Are Arthroscopy or Joint Replacement Considered?",
        body: "Arthroscopy may be suitable for certain joint conditions, depending on the structure affected and the expected benefit. Joint replacement may be considered when advanced arthritis causes substantial pain and functional limitations despite appropriate non-surgical treatment. Your orthopaedic specialist can explain the potential benefits, risks, alternatives, and recovery requirements for your specific condition.",
        inlineLinks: [
          {
            text: "Arthroscopy",
            href: "/procedure/operative-arthroscopy",
          },
          {
            text: "Joint replacement",
            href: "/procedure/total-hip-replacement",
          },
        ],
      },
      {
        heading: "When Should You Consult a Hip or Shoulder Specialist?",
        body: "Consider an orthopaedic consultation if joint pain persists, repeatedly disturbs sleep, limits walking or arm movement, or fails to improve with appropriate initial care. If you are looking for a hip pain or shoulder pain doctor in Saharanpur, Charitable Hospital can help arrange an orthopaedic evaluation to identify the cause and discuss your treatment options.",
      },
    ],
    faqs: [
      {
        question: "Which doctor should I consult for hip or shoulder pain in Saharanpur?",
        answer:
          "An orthopaedic specialist can evaluate persistent hip or shoulder pain, assess joint movement, and recommend appropriate investigations or treatment. You can contact Charitable Hospital in Saharanpur to arrange a consultation.",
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
          "Costs depend on the condition and the treatment required, including consultation, imaging, physiotherapy, medication, injections, or surgery. Contact Charitable Hospital for current charges and a personalised estimate.",
      },
    ],
  },
],
    why: {
      title: "Orthopaedic Facilities & Consultants",
      subtitle: "Orthopaedic assessment, imaging, and surgical care in Saharanpur",
      points: [
        "Operating theatres, inpatient beds, physiotherapy support, and in-house pathology, X-ray, ECG, and ultrasound (most reports issued the same day)",
        "Every admitted patient receives three meals a day, at no charge",
        "Consultants: Dr. Saamarthya Gupta (Morning OPD 11:00 AM–2:00 PM) and Dr. Himanshu Verma (Evening OPD 5:00 PM–7:00 PM)",
        "Walk in to the OPD desk during consulting hours or call +91 89288 72030",
        "Consultation fee: ₹100 first visit; ₹50 follow-up (only within 7 days of first visit); PM-JAY cashless joint replacement for eligible patients",
      ],
    },
    steps: {
      title: "How to Plan Your Visit",
      items: [
        {
          title: "Walk In or Request an Appointment",
          description:
            "Register at the OPD desk during consulting hours, call +91 89288 72030, or book online.",
        },
        {
          title: "Clinical Examination & Imaging",
          description:
            "Your orthopaedic surgeon reviews your symptoms and history, examines the joint, and advises X-ray or further tests if needed.",
        },
        {
          title: "Individualised Care Plan",
          description:
            "Discuss appropriate non-surgical or surgical options, rehabilitation, and follow-up.",
        },
      ],
    },
    faqs: [
      {
        question: "Do I need an appointment?",
        answer:
          "No. You can register at the OPD desk during consulting hours, call +91 89288 72030, or request a slot online.",
      },
      {
        question: "Are knee and hip replacement covered under Ayushman Bharat PM-JAY?",
        answer:
          "Joint replacement (including knee and hip replacement) is covered under Ayushman Bharat PM-JAY for eligible patients, subject to scheme eligibility and applicable rules. Bring your Ayushman card and a photo identity document during consultation.",
      },
      {
        question: "Do you have an X-ray facility?",
        answer:
          "Yes. We offer in-house digital X-ray, and most reports are issued the same day.",
      },
      {
        question: "Who are the orthopaedic consultants and what are their OPD hours?",
        answer:
          "Dr. Saamarthya Gupta (MBBS, MS, FIJR) attends morning OPD from 11:00 AM to 2:00 PM (no evening OPD). Dr. Himanshu Verma (MBBS, MS Orthopaedics) attends evening OPD from 5:00 PM to 7:00 PM. All OPDs run Monday to Saturday and are closed on Sunday; hospital, emergency, and surgical services remain available 24/7.",
      },
      {
        question: "What is the OPD consultation fee for orthopaedics?",
        answer:
          "The orthopaedic consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if the patient returns within 7 days of the first visit.",
      },
      {
        question: "What information is helpful to check when choosing an orthopaedic doctor in Saharanpur?",
        answer:
          "Patients commonly look at the surgeon's qualifications (such as MS Orthopaedics or Fellowship in Joint Replacement), medical council registration, OPD availability, in-house digital X-ray and laboratory support, pre-surgical medical evaluation, and clear consultation fee information. At Saharanpur Charitable Hospital, both consultants' qualifications, OPD sessions, and consultation fees (₹100 first visit; ₹50 follow-up within 7 days) are listed transparently.",
      },
    ],
  },
  {
    id: 2,
    slug: "gynaecology",
    title: "Gynaecology and Obstetrics",
    seoTitle: "Gynaecologist in Saharanpur – Pregnancy, Delivery & PCOS Care",
    h1: "Gynaecology & Maternity Care in Saharanpur",
    subtitle: "Antenatal, Delivery & Women's Health",
    keywords: [],
    doctorSlug: "dr-javeria-fatimah",
    doctorSlugs: ["dr-javeria-fatimah"],
    description:
      "Our gynaecology department provides antenatal care, delivery and postnatal care, along with treatment for gynaecological conditions in women of all ages.",
    introDetails:
      "Dr. Javeria Fatimah (MBBS, DGO) consults Monday to Saturday from 11:00 AM to 6:00 PM (OPD closed Sunday; 24/7 emergency available). In-house ultrasound (PCPNDT Act registered), labour room, operating theatre, and newborn paediatric review before discharge are available on site.",
    metaDescription:
      "Antenatal care, delivery, PCOS & fibroids with Dr. Javeria Fatimah at Saharanpur Charitable Hospital. Mon–Sat OPD, ultrasound, ₹100 OPD & free patient meals.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के स्त्री रोग एवं प्रसूति विभाग में गर्भावस्था देखभाल, हाई-रिस्क प्रेगनेंसी, प्रसव, इन-हाउस अल्ट्रासाउंड (PCPNDT एक्ट पंजीकृत), PCOS/PCOD, अनियमित पीरियड्स, फाइब्रॉइड और ओवेरियन सिस्ट का परामर्श उपलब्ध है। OPD सोमवार से शनिवार सुबह 11:00 से शाम 6:00 बजे तक (24×7 इमरजेंसी उपलब्ध); पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है।",
    discount: "₹100 First Visit",
    highlights: [
      { label: "First Visit OPD", value: "₹100" },
      { label: "Follow-Up (7 Days)", value: "₹50" },
      { label: "OPD (Mon–Sat)", value: "11:00 AM–6:00 PM" },
      { label: "In-House Facility", value: "Ultrasound & Labour Room" },
    ],
    images: [
      "https://plus.unsplash.com/premium_photo-1702598564277-0984e20bafb7?q=80&w=1136&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1661606400554-a2055d50ee08?q=80&w=1169&auto=format&fit=crop",
    ],
    tags: ["Maternity", "PCOS Care", "In-House Ultrasound"],
    problems: [
      {
        id: "01",
        slug: "high-risk-pregnancy",
        track: "Maternity",
        title: "Antenatal & High-Risk Pregnancy Care",
        description:
          "Antenatal check-ups, foetal monitoring, delivery planning, postnatal care, and closer clinical follow-up for high-risk pregnancies.",
        img: "https://plus.unsplash.com/premium_photo-1664453891724-e8d5c42a91e8?q=80&w=686&auto=format&fit=crop",
        metaDescription:
          "Antenatal check-ups, high-risk pregnancy care, delivery & postnatal care at Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. Mon–Sat OPD 11–6.",
        hindiSummary:
          "सहारनपुर चैरिटेबल हॉस्पिटल में नियमित गर्भावस्था जांच, हाई-रिस्क प्रेगनेंसी (BP, शुगर या पिछली जटिलता), इन-हाउस अल्ट्रासाउंड (PCPNDT एक्ट पंजीकृत), सामान्य व सीज़ेरियन प्रसव और प्रसवोत्तर देखभाल उपलब्ध है। डॉ. जवेरिया फ़ातिमा की OPD प्रतिदिन 11:00–6:00 बजे; पहली फीस ₹100।",
        relatedProcedureSlugs: [
          "normal-operative-delivery",
          "obstetric-gynaecological-ultrasound",
        ],
        faqs: [
          {
            question: "Which signs during pregnancy need prompt medical attention?",
            answer: "Bleeding or severe abdominal pain, fluid leaking from the vagina, reduced or unusual baby movements, swelling of the face or hands with headache, rising blood pressure, or severe lasting morning sickness should be reviewed by a doctor promptly.",
          },
          {
            question: "Does Charitable Hospital Saharanpur provide delivery, ultrasound, and postnatal care?",
            answer: "Yes. Services include antenatal check-ups and monitoring, normal and operative delivery (C-section), in-house ultrasound (PCPNDT Act registered; foetal sex is never disclosed), paediatric newborn review before discharge, and postnatal and lactation guidance.",
          },
        ],
        symptoms: [
          "Missed period or confirmed pregnancy needing antenatal care",
          "Blood pressure that rises during pregnancy or gestational diabetes",
          "Reduced or unusual baby movements",
          "Swelling of face or hands with headache",
          "Bleeding, fluid leaking, or severe lower abdominal pain",
        ],
        content: [
          {
            heading: "Antenatal and High-Risk Pregnancy Care",
            body: "Regular antenatal consultations help monitor maternal health and foetal growth throughout pregnancy. Some pregnancies require closer clinical review because of blood pressure, gestational diabetes, previous pregnancy history, or concerns that arise during pregnancy.",
          },
          {
            heading: "In-House Ultrasound & Monitoring",
            body: "Ultrasound and laboratory investigations are available in-house. Our ultrasound unit is registered under the PCPNDT Act; determination of the sex of a foetus is a criminal offence and is never carried out here.",
          },
          {
            heading: "Delivery and Postnatal Care",
            body: "Services include normal and operative delivery (caesarean section), with a labour room, operating theatre, inpatient beds, and paediatric review of every newborn before discharge. Postnatal recovery and lactation guidance are also provided. Eligible patients are covered under Ayushman Bharat PM-JAY.",
          },
          {
            heading: "Preparing for Your Antenatal Visit",
            body: "Bring your previous antenatal card, blood test reports, ultrasound scans, and Ayushman Bharat card if eligible. Registering early during pregnancy helps the maternity team coordinate delivery planning and newborn follow-up smoothly.",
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
          "PCOS/PCOD evaluation and management in Saharanpur for irregular periods, acne, weight changes and difficulty conceiving. Mon–Sat OPD 11–6 at Charitable Hospital.",
        hindiSummary:
          "अनियमित पीरियड्स, चेहरे पर मुहांसे या अतिरिक्त बाल, वजन बढ़ना और गर्भधारण में कठिनाई जैसे PCOS/PCOD लक्षणों की जांच सहारनपुर चैरिटेबल हॉस्पिटल में उपलब्ध है। इन-हाउस अल्ट्रासाउंड और ब्लड टेस्ट की सुविधा है। प्रतिदिन OPD 11:00–6:00 बजे; पहली फीस ₹100।",
        relatedProcedureSlugs: ["obstetric-gynaecological-ultrasound"],
        faqs: [
          {
            question: "What symptoms may be linked to PCOS/PCOD?",
            answer: "PCOS/PCOD may be associated with irregular or missed periods, acne, excess facial or body hair, weight changes, or difficulty conceiving. Symptoms vary from person to person.",
          },
          {
            question: "What should I bring to a PCOS/PCOD consultation at Charitable Hospital Saharanpur?",
            answer: "Bring your menstrual history, previous reports, and a list of current medicines. Gynaecology OPD is open Monday to Saturday from 11:00 AM to 6:00 PM (closed Sunday; 24/7 emergency available), and the first consultation is ₹100.",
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
            heading: "What Is PCOS / PCOD?",
            body: "Polycystic Ovary Syndrome (PCOS/PCOD) is a common hormonal condition in women of reproductive age. It can affect menstrual cycle regularity, ovulation, skin, hair growth, and metabolism, and symptoms differ from one woman to another.",
          },
          {
            heading: "Common Symptoms & Long-Term Health",
            body: "Many patients visit for delayed or missed periods, persistent acne, excess facial or body hair, weight changes, or difficulty conceiving. Early review also helps monitor blood sugar, thyroid function, and cholesterol where clinically relevant.",
          },
          {
            heading: "How PCOS / PCOD Is Diagnosed at Charitable Hospital",
            body: "Assessment starts with a detailed menstrual and symptom history. When clinically advised, your gynaecologist may recommend in-house blood tests (hormone, thyroid, or blood sugar panels) and a pelvic ultrasound, available on site at Saharanpur Charitable Hospital.",
          },
          {
            heading: "Medical & Lifestyle Management Options",
            body: "Management depends on your symptoms and whether you are planning a pregnancy. It may combine structured nutrition, regular physical activity, cycle-regulating medicines, or fertility counselling tailored to your individual assessment.",
          },
          {
            heading: "Preparing for Your Consultation",
            body: "Note the dates of your last few menstrual cycles and bring previous lab reports, ultrasound scans, and a list of current medicines. Dr. Javeria Fatimah consults Monday to Saturday from 11:00 AM to 6:00 PM (24/7 emergency available) at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road.",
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
          "Assessment and care options for uterine fibroids and ovarian cysts in Saharanpur, including heavy bleeding and pelvic pressure. Gynaecology OPD at Charitable Hospital.",
        hindiSummary:
          "गर्भाशय में फाइब्रॉइड (रसौली) और ओवेरियन सिस्ट के कारण भारी रक्तस्राव, पेट के निचले हिस्से में दबाव या दर्द की जांच सहारनपुर चैरिटेबल हॉस्पिटल में की जाती है। इन-हाउस अल्ट्रासाउंड के बाद दवा, नियमित निगरानी या आवश्यक होने पर सर्जिकल विकल्प बताए जाते हैं। पहली OPD फीस ₹100।",
        relatedProcedureSlugs: ["obstetric-gynaecological-ultrasound"],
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
            heading: "Understanding Uterine Fibroids and Ovarian Cysts",
            body: "Uterine fibroids are non-cancerous growths in or on the uterus, while ovarian cysts are fluid-filled sacs on the ovary. Many are small and cause no trouble, while others lead to heavy bleeding, pelvic pressure, frequent urination, or lower back discomfort.",
          },
          {
            heading: "Symptoms That Need Timely Evaluation",
            body: "Consult a gynaecologist if you experience unusually heavy or prolonged periods, anaemia-related tiredness, persistent pelvic fullness, or pain. Sudden, severe lower abdominal pain with fever or vomiting needs urgent hospital assessment.",
          },
          {
            heading: "In-House Diagnosis at Charitable Hospital",
            body: "Evaluation includes a clinical history, physical examination, and in-house pelvic ultrasound and blood tests (such as haemoglobin levels) to check size, location, and overall impact.",
          },
          {
            heading: "Observation, Medicines, and Procedural Options",
            body: "Not every fibroid or cyst requires surgery. Depending on size, symptoms, age, and fertility plans, your doctor may advise periodic monitoring, symptom-relieving medicines, or gynaecological surgical/laparoscopic procedures when clinically indicated.",
          },
          {
            heading: "Follow-Up and What to Bring",
            body: "Bring any earlier ultrasound scans and blood reports so your gynaecologist can compare changes over time during Monday to Saturday OPD (11:00 AM–6:00 PM).",
          },
        ],
      },
      {
        id: "04",
        slug: "menstrual-menopausal-health",
        track: "Women's Health",
        title: "Menstrual Irregularities & Menopausal Health",
        description:
          "Clinical evaluation and management for irregular or heavy periods, adolescent menstrual concerns, and menopausal symptoms.",
        img: "https://plus.unsplash.com/premium_photo-1702598564277-0984e20bafb7?q=80&w=1136&auto=format&fit=crop",
        metaDescription:
          "Menstrual irregularities, adolescent gynaecology and menopausal health consultations at Charitable Hospital, Saharanpur. Mon–Sat OPD 11 AM–6 PM.",
        hindiSummary:
          "अनियमित या भारी पीरियड्स, पीरियड्स के दौरान तेज दर्द, किशोरावस्था की माहवारी समस्याएं और मेनोपॉज (रजोनिवृत्ति) से जुड़े लक्षणों के लिए सहारनपुर चैरिटेबल हॉस्पिटल में प्रतिदिन 11:00–6:00 बजे स्त्री रोग परामर्श उपलब्ध है। पहली OPD फीस ₹100 है।",
        relatedProcedureSlugs: ["obstetric-gynaecological-ultrasound"],
        faqs: [
          {
            question: "When should I consult a gynaecologist for irregular or heavy periods?",
            answer: "Consult a gynaecologist if cycles are consistently irregular, bleeding is unusually heavy or prolonged, bleeding occurs between periods or after menopause, or period pain disrupts daily activities.",
          },
          {
            question: "Are blood tests and ultrasound available in-house for menstrual evaluation?",
            answer: "Yes. Both in-house pathology and ultrasound are available at Saharanpur Charitable Hospital to support clinical evaluation.",
          },
        ],
        symptoms: [
          "Irregular, delayed, or missed menstrual cycles",
          "Heavy or prolonged menstrual bleeding",
          "Severe menstrual cramps or pelvic pain",
          "Hot flushes, sleep disturbance, or mood changes around menopause",
          "Bleeding after menopause",
        ],
        content: [
          {
            heading: "Menstrual, Adolescent, and Menopausal Care",
            body: "Hormonal and reproductive health shifts across adolescence, reproductive years, and menopause. Irregular cycles, heavy bleeding, severe cramps, or menopausal symptoms can be evaluated calmly in Monday to Saturday OPD.",
          },
          {
            heading: "Common Causes of Cycle Changes",
            body: "Irregular or heavy bleeding may stem from hormonal shifts, thyroid disorders, anaemia, PCOS, uterine fibroids, or perimenopause. Identifying the underlying cause avoids guesswork and guides safe treatment.",
          },
          {
            heading: "Symptoms You Should Not Ignore",
            body: "Seek evaluation if bleeding lasts more than seven days, requires frequent pad changes, occurs between periods, or starts again after menopause has been established.",
          },
          {
            heading: "In-House Tests and Individualised Care",
            body: "Your gynaecologist reviews your cycle history and, where clinically indicated, advises in-house blood tests (CBC, thyroid, sugar) or ultrasound. Care may include medicines, nutritional support for anaemia, cervical screening (Pap smear), and menopausal symptom guidance.",
          },
          {
            heading: "Planning Your Visit at Charitable Hospital",
            body: "Gynaecology OPD runs Monday to Saturday from 11:00 AM to 6:00 PM (24/7 emergency available) with Dr. Javeria Fatimah (Hindi, English, and Urdu spoken). Bring your cycle dates and any recent test reports.",
          },
        ],
      },
    ],
    why: {
      title: "Gynaecology & Maternity Facilities",
      subtitle: "Department facilities and consultation details at Charitable Hospital",
      points: [
        "Labour room, operating theatre, inpatient beds, and in-house pathology, X-ray, ECG, and ultrasound (PCPNDT Act registered; most reports issued the same day)",
        "Every admitted patient receives three meals a day, at no charge",
        "Paediatrician reviews every newborn delivered at the hospital before discharge",
        "Consultant: Dr. Javeria Fatimah (MBBS, DGO) — Monday to Saturday OPD 11:00 AM–6:00 PM (24/7 emergency available) in Hindi, English, and Urdu",
        "Consultation ₹100 first visit; ₹50 follow-up (only within 7 days of first visit); delivery covered under Ayushman Bharat PM-JAY for eligible patients",
      ],
    },
    steps: {
      title: "How to Plan Your Visit",
      items: [
        {
          title: "Walk In or Call to Book",
          description:
            "Register at the OPD desk Monday to Saturday between 11:00 AM and 6:00 PM, call +91 89288 72030, or book online.",
        },
        {
          title: "Consult With Your Specialist",
          description:
            "Discuss your symptoms, pregnancy or menstrual history, and previous reports with Dr. Javeria Fatimah.",
        },
        {
          title: "Investigations & Follow-Up",
          description:
            "Complete any advised in-house ultrasound or laboratory tests and review your care plan.",
        },
      ],
    },
    faqs: [
      {
        question: "Is ultrasound available at the hospital?",
        answer:
          "Yes. Ultrasound is available in-house. Our unit is registered under the PCPNDT Act, and the sex of the foetus is never disclosed.",
      },
      {
        question: "Is delivery covered under Ayushman Bharat?",
        answer:
          "Delivery is covered under PM-JAY for eligible patients. Please register during pregnancy so the paperwork is ready.",
      },
      {
        question: "Will a paediatrician see my baby?",
        answer:
          "Yes. Our paediatrician reviews every newborn before discharge.",
      },
      {
        question: "What are the gynaecology OPD hours and consultation fees?",
        answer:
          "Gynaecology OPD is open Monday to Saturday from 11:00 AM to 6:00 PM (closed Sunday; 24/7 emergency available). The first consultation is ₹100, and a follow-up visit is ₹50 only if the patient returns within 7 days of the first visit.",
      },
      {
        question: "What gynaecological conditions are treated in this department?",
        answer:
          "Conditions include antenatal and high-risk pregnancy, PCOS/PCOD, menstrual irregularities, uterine fibroids, ovarian cysts, and adolescent and menopausal health.",
      },
    ],
  },

  {
    id: 3,
    slug: "paediatrics",
    title: "Paediatrics",
    seoTitle: "Child Specialist in Saharanpur – Newborn Care & Vaccination",
    h1: "Paediatrics & Child Care in Saharanpur",
    subtitle: "Newborn, Infant & Child Healthcare",
    keywords: [],
    doctorSlug: "dr-surekha-meena",
    doctorSlugs: ["dr-surekha-meena"],
    description:
      "Our paediatric department cares for newborns, infants and children. We cover routine immunisation, growth monitoring, childhood illness, inpatient care, and 24/7 NICU support.",
    introDetails:
      "Dr. Surekha Meena (MBBS, DCH, DNB Paediatrics) consults Monday to Saturday from 11:00 AM–1:00 PM and 6:00 PM–7:00 PM. National and IAP schedule vaccines, immunisation record cards, inpatient beds, and 24/7 NICU support are available.",
    metaDescription:
      "Newborn care, vaccination, childhood fevers & asthma with Dr. Surekha Meena at Saharanpur Charitable Hospital. Morning & evening OPD, ₹100 first visit.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के शिशु रोग विभाग में नवजात शिशु देखभाल, 24×7 NICU, बच्चों का टीकाकरण (राष्ट्रीय एवं IAP शेड्यूल), अस्थमा व एलर्जी, बुखार, दस्त और ग्रोथ मॉनिटरिंग की सुविधा उपलब्ध है। OPD समय: सुबह 11:00–1:00 और शाम 6:00–7:00 बजे। पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है।",
    discount: "₹100 First Visit",
    highlights: [
      { label: "First Visit OPD", value: "₹100" },
      { label: "Follow-Up (7 Days)", value: "₹50" },
      { label: "OPD Timings", value: "11 AM–1 PM & 6–7 PM" },
      { label: "Newborn Support", value: "24/7 NICU & Vaccines" },
    ],
    icon: Baby,
    images: [
     '/services/padiatrics_saharanpur_charitable_hospital.webp',
    ],
    tags: ["Immunisation", "Newborn & 24/7 NICU", "Growth Monitoring"],
    problems: [
   {
    id: "01",
    slug: "vaccination-schedules",
    track: "Immunisation",
    title: "Immunisation Schedules",
    description:
      "National immunisation schedule and Indian Academy of Paediatrics (IAP) vaccines with individual immunisation record cards.",
    img: "/services/vaccination_shedule.png",
    metaDescription:
      "Child immunisation in Saharanpur: national schedule and IAP vaccines, catch-up doses and vaccination cards at Charitable Hospital.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल के शिशु रोग विभाग में बच्चों का राष्ट्रीय टीकाकरण (National Schedule) और IAP द्वारा अनुशंसित अतिरिक्त टीके उपलब्ध हैं। पहली विजिट पर टीकाकरण कार्ड दिया जाता है और छूटी हुई खुराक के लिए कैच-अप शेड्यूल तय किया जाता है। OPD: 11:00–1:00 व 6:00–7:00 बजे; पहली फीस ₹100।",
    faqs: [
      {
        question: "What should I do if my child missed a vaccine dose?",
        answer: "A missed or delayed dose does not always mean starting again. In most cases the paediatrician can arrange a catch-up schedule, so contact the clinic as soon as you notice a missed dose.",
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
        body: "Vaccines help protect infants and children from serious infectious diseases such as measles, polio, hepatitis B, diphtheria, tetanus, and whooping cough. Timely immunisation also helps protect other children in the community who are too young or unable to be vaccinated.",
      },
      {
        heading: "Which Vaccines Does My Child Need?",
        body: "The vaccines recommended depend on your child's age and the national immunisation schedule. Your paediatrician can review your child's vaccination card and explain which doses are due now and which are coming next.",
      },
      {
        heading: "What If a Dose Was Missed?",
        body: "A missed or delayed dose does not always mean starting again. In most cases your paediatrician can arrange a catch-up schedule. Contact the clinic as soon as you notice a missed dose.",
      },
      {
        heading: "Common Reactions After Vaccination",
        body: "Mild fever, fussiness, or soreness at the injection site is common for a day or two. Seek medical advice if the fever is high or lasts longer, if your child is unusually drowsy, cries inconsolably, or you notice breathing difficulty, swelling of the face, or a rash.",
      },
      {
        heading: "Keeping a Vaccination Record",
        body: "Keep your child's immunisation card safe and bring it to every visit. A complete record is often needed for school admission, travel, and future medical care.",
      },
    ],
    
    
  },
  {
    id: "02",
    slug: "asthma-allergies",
    track: "Respiratory",
    title: "Asthma & Allergies",
    description: "Evaluation and management of childhood asthma, wheezing, and allergies, including trigger assessment and inhaler or nebulisation guidance.",
    img: "/services/asthmaandallergies_sahranpur.webp",
    metaDescription:
      "Childhood asthma & allergy care in Saharanpur: trigger assessment, inhaler & nebulisation guidance at Charitable Hospital, Jail Chungi, Dehradun Road. ₹100 OPD.",
    hindiSummary:
      "बच्चों में बार-बार खांसी, सांस फूलना, सीटी जैसी आवाज (व्हीज़िंग) और एलर्जी के लिए सहारनपुर चैरिटेबल हॉस्पिटल में शिशु रोग परामर्श, ट्रिगर पहचान और इनहेलर/नेबुलाइजेशन मार्गदर्शन उपलब्ध है। OPD: सुबह 11:00–1:00 व शाम 6:00–7:00 बजे; पहली फीस ₹100।",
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
        body: "A paediatrician will ask about symptoms, triggers, and family history, and examine your child's chest. Depending on age and findings, breathing tests, allergy tests, or chest X-rays may be advised.",
      },
      {
        heading: "Treatment and Daily Management",
        body: "Treatment may include reliever and controller inhalers, nebulisation, allergy medicines, and avoiding known triggers. Most children do well with a written asthma action plan, correct inhaler technique, and regular follow-up.",
      },
      {
        heading: "When Should You Consult a Paediatrician?",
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
      "Newborn baby care in Saharanpur: feeding and weight checks, newborn jaundice assessment and parent guidance at Charitable Hospital Paediatrics. ₹100 OPD.",
    hindiSummary:
      "नवजात शिशु की जांच, पीलिया (जॉन्डिस), स्तनपान व वजन बढ़ोतरी की निगरानी और 24×7 NICU सहायता सहारनपुर चैरिटेबल हॉस्पिटल में उपलब्ध है। यहाँ जन्मे हर नवजात की छुट्टी से पहले शिशु रोग विशेषज्ञ द्वारा जांच की जाती है। पहली OPD फीस ₹100।",
    faqs: [
      {
        question: "Is newborn jaundice serious?",
        answer: "Mild yellowing of the skin is common in the first week and is usually harmless. Jaundice that appears early, spreads quickly, or lasts longer needs a doctor's assessment and may need a blood test.",
      },
      {
        question: "What are the danger signs in a newborn baby?",
        answer: "Take your baby to a doctor immediately for fever, refusal to feed, very sleepy or limp behaviour, fast or difficult breathing, vomiting everything, or fewer wet diapers than usual.",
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
        body: "The first few weeks of life are a period of rapid adjustment. Regular newborn check-ups help make sure your baby is feeding well, gaining weight, and developing normally.",
      },
      {
        heading: "Feeding and Weight Gain",
        body: "Most newborns feed frequently, often 8 to 12 times a day. A paediatrician can check latching, milk intake, and weight gain, and guide you if feeding is difficult.",
      },
      {
        heading: "Newborn Jaundice",
        body: "Mild yellowing of the skin is common in the first week. It is usually harmless, but jaundice that appears early, spreads quickly, or lasts longer needs a doctor's assessment and may need a blood test.",
      },
      {
        heading: "Danger Signs in a Newborn",
        body: "Take your baby to a doctor immediately for fever, refusal to feed, very sleepy or limp behaviour, fast or difficult breathing, vomiting everything, or fewer wet diapers than usual.",
      },
      {
        heading: "Support for New Parents",
        body: "Colic, sleep patterns, cord care, and bathing are common worries. Your paediatrician can answer your questions so you feel more confident caring for your baby at home.",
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
      "Child growth and milestone monitoring in Saharanpur: height, weight and development checks with nutrition guidance at Charitable Hospital Paediatrics. ₹100 OPD.",
    hindiSummary:
      "बच्चे की लंबाई, वजन, पोषण और उम्र के अनुसार विकास (बैठना, चलना, बोलना) की नियमित जांच सहारनपुर चैरिटेबल हॉस्पिटल के शिशु रोग विभाग में उपलब्ध है। डॉ. सुरेखा मीणा OPD: 11:00–1:00 व 6:00–7:00 बजे; पहली फीस ₹100।",
    faqs: [
      {
        question: "What does growth monitoring include?",
        answer: "Growth monitoring means regularly measuring your child's height, weight, and head size and plotting them on standard growth charts, along with checking developmental milestones such as sitting, walking, and speaking.",
      },
      {
        question: "When should I consult a paediatrician about my child's growth?",
        answer: "Consult a doctor if your child has stopped gaining weight, seems to have lost skills they previously had, or is not meeting milestones for their age.",
      },
    ],
    symptoms: [
      "Height or weight much lower or higher than other children of the same age",
      "Delayed sitting, walking, or talking",
      "Poor appetite or fussy eating",
      "Frequent illness",
      "Difficulty with learning, attention, or behaviour",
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
        body: "A balanced diet with enough protein, iron, calcium, and vitamins supports growth. Your paediatrician can suggest age-appropriate foods and supplements only when they are needed.",
      },
      {
        heading: "When Should You Consult a Paediatrician?",
        body: "Consult a doctor if your child has stopped gaining weight, seems to have lost skills they previously had, or is not meeting milestones for their age. Early support often makes a big difference.",
      },
    ],
  },
  {
    id: "05",
    slug: "fevers-diarrhoea",
    track: "Childhood Illness",
    title: "Childhood Fevers & Diarrhoea",
    description:
      "Assessment and inpatient or outpatient care for childhood fevers, infections, diarrhoea, and dehydration.",
    img: "/services/padiatrics_saharanpur_charitable_hospital.webp",
    metaDescription:
      "Assessment and care for childhood fevers, infections, diarrhoea and dehydration at Charitable Hospital Paediatrics, Saharanpur.",
    hindiSummary:
      "बच्चों में तेज बुखार, उल्टी, दस्त और पानी की कमी (डिहाइड्रेशन) के लिए सहारनपुर चैरिटेबल हॉस्पिटल में इन-हाउस लैब जांच, ORS व दवा परामर्श, शिशु वार्ड और 24×7 इमरजेंसी सुविधा उपलब्ध है।",
    faqs: [
      {
        question: "When does a child with fever or diarrhoea need urgent hospital care?",
        answer: "Come directly to the 24-hour emergency department if your child is drowsy, not feeding or unable to keep fluids down, breathing fast, has sunken eyes or very few wet nappies, or has a high fever that is not settling.",
      },
      {
        question: "Are blood tests and inpatient paediatric beds available at Charitable Hospital?",
        answer: "Yes. In-house pathology, paediatric inpatient beds, and 24-hour emergency cover are available at the hospital.",
      },
    ],
    symptoms: [
      "Persistent or high fever",
      "Loose motions or repeated vomiting",
      "Dry mouth, crying without tears, or fewer wet nappies",
      "Refusal to feed or unusual drowsiness",
      "Fast or difficult breathing",
    ],
    content: [
      {
        heading: "Childhood Fevers, Infections, and Diarrhoea",
        body: "Viral and bacterial infections, seasonal fevers, and stomach upsets are common in infants and children. Diarrhoea and vomiting can lead to dehydration quickly in young children if fluids are not replaced.",
      },
      {
        heading: "When to Seek Urgent Care",
        body: "Bring your child to the 24-hour casualty department immediately if they are drowsy, not feeding, breathing fast, vomiting repeatedly, or showing signs of dehydration.",
      },
      {
        heading: "Assessment and Treatment",
        body: "Evaluation includes clinical examination and in-house laboratory tests where indicated. Care may involve oral rehydration, prescribed medicines, or inpatient monitoring and intravenous fluids when needed.",
      },
      {
        heading: "Home Care & When to Return for Follow-Up",
        body: "Continue small, frequent sips of ORS and age-appropriate feeds as advised by your paediatrician, and avoid giving unprescribed antibiotics or adult fever medicines. Return promptly if fever persists beyond two days or symptoms worsen.",
      },
    ],
  },
    ],

    why: {
  title: "Paediatric Facilities & Care",
  subtitle: "Newborn, infant, and child healthcare at Charitable Hospital",
  points: [
    "Paediatric beds, 24/7 NICU, 24-hour emergency cover, and in-house pathology, X-ray, ECG, and ultrasound (most reports issued the same day)",
    "Every admitted patient receives three meals a day, at no charge",
    "Immunisation clinic offering national schedule and IAP vaccines with immunisation record cards",
    "Newborn review before discharge, day-7 follow-up, and growth and developmental monitoring",
    "Consultant: Dr. Surekha Meena (OPD 11:00 AM–1:00 PM & 6:00 PM–7:00 PM); ₹100 first visit, ₹50 follow-up (only within 7 days of first visit)",
  ],
},
steps: {
  title: "How to Plan Your Visit",
  items: [
    { title: "Walk In or Request an Appointment", description: "Register at the OPD desk during consulting hours, call +91 89288 72030, or book online." },
    { title: "Consult Your Paediatrician", description: "The doctor examines your child, reviews growth or immunisation records, and advises any tests needed." },
    { title: "Follow the Care Plan", description: "Receive clear treatment, feeding or immunisation guidance, and scheduled follow-up." },
  ],
},
    faqs: [
      {
        question: "Do you give the government immunisations?",
        answer: "Yes. We provide the vaccines in the national schedule, and the additional vaccines advised by the Indian Academy of Paediatrics (IAP).",
      },
      {
        question: "My baby was born here. When should the first visit be?",
        answer: "We ask you to bring your baby back on day seven. The appointment is given at discharge.",
      },
      {
        question: "Do you keep an immunisation record?",
        answer: "Yes. We issue a card at the first visit and record every dose given.",
      },
      {
        question: "Is 24/7 NICU and emergency paediatric care available?",
        answer: "Yes. Saharanpur Charitable Hospital provides 24/7 NICU support, paediatric inpatient beds, in-house laboratory testing, and 24-hour emergency cover.",
      },
      {
        question: "What are the paediatric OPD timings and consultation fee?",
        answer: "Dr. Surekha Meena (MBBS, DCH, DNB Paediatrics) consults from 11:00 AM to 1:00 PM and 6:00 PM to 7:00 PM. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if the patient returns within 7 days of the first visit.",
      },
    ],
  },
  {
    id: 4,
    slug: "general-physician",
    title: "General Medicine",
    seoTitle: "General Physician in Saharanpur – Diabetes, BP & Fever Care",
    h1: "General Medicine Hospital in Saharanpur",
    subtitle: "Internal Medicine & Adult Care",
    keywords: [],
    doctorSlug: "dr-rajendran-pillai",
    doctorSlugs: ["dr-rajendran-pillai"],
    description:
      "Our general medicine department evaluates and manages adult medical conditions, including sudden illness and long-term disease.",
    introDetails:
      "Dr. Rajendran Pillai (MBBS, MD General Medicine) conducts morning OPD from 11:00 AM to 2:00 PM. In-house pathology laboratory with same-day reporting for most tests, digital ECG, X-ray, and 24-hour emergency support are available.",
    metaDescription:
      "Diabetes, BP, thyroid & fever care with Dr. Rajendran Pillai (MD) at Saharanpur Charitable Hospital. In-house lab, 24/7 emergency & ₹100 morning OPD.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के जनरल मेडिसिन विभाग में टाइप 2 डायबिटीज, हाई ब्लड प्रेशर, थायरॉयड, कोलेस्ट्रॉल, डेंगू, टाइफाइड, मलेरिया और श्वसन संक्रमण का परामर्श उपलब्ध है। इन-हाउस पैथोलॉजी लैब (अधिकांश रिपोर्ट उसी दिन), डिजिटल ECG, एक्स-रे और 24×7 इमरजेंसी सुविधा उपलब्ध है। OPD समय: सुबह 11:00–2:00; पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50।",
    discount: "₹100 First Visit",
    highlights: [
      { label: "First Visit OPD", value: "₹100" },
      { label: "Follow-Up (7 Days)", value: "₹50" },
      { label: "Morning OPD", value: "11:00 AM–2:00 PM" },
      { label: "Diagnostics", value: "In-House Lab & ECG" },
    ],
    icon: Stethoscope,
    images: [
      'https://plus.unsplash.com/premium_photo-1673953509975-576678fa6710?q=80&w=1170&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1170&auto=format&fit=crop'
    ],
    tags: ["Diabetes & BP Care", "Fever & Infections", "In-House Pathology"],
    problems: [
     {
    id: "01",
    slug: "diabetes-blood-pressure",
    track: "Metabolic",
    title: "Diabetes & Blood Pressure",
    description: "Diagnosis, regular blood sugar and BP monitoring, medication review, and diet guidance for adults with Type 2 diabetes or hypertension.",
    metaDescription:
      "Type 2 diabetes & high blood pressure care in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. In-house HbA1c, lab tests & ECG. Morning OPD ₹100.",
    hindiSummary:
      "टाइप 2 डायबिटीज (शुगर) और हाई ब्लड प्रेशर की नियमित जांच, दवा समायोजन और आहार मार्गदर्शन सहारनपुर चैरिटेबल हॉस्पिटल में डॉ. राजेंद्रन पिल्लई (MD जनरल मेडिसिन) द्वारा सुबह 11:00–2:00 बजे उपलब्ध है। इन-हाउस HbA1c, शुगर व ECG सुविधा; पहली फीस ₹100।",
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
        question: "What tests are available for diabetes and blood pressure at Charitable Hospital Saharanpur?",
        answer: "Our in-house pathology lab provides fasting and post-meal blood sugar, HbA1c, lipid profile, kidney function (KFT), and digital ECG testing alongside ₹100 OPD physician consultations.",
      },
      {
        question: "How much does a diabetes or BP follow-up visit cost at Saharanpur Charitable Hospital?",
        answer: "A first General Medicine OPD visit is ₹100, and a follow-up visit is ₹50 only if the patient returns within 7 days of the first visit.",
      },
    ],
    
  },
  {
    id: "02",
    slug: "fever-infections",
    track: "Acute Care",
    title: "Fever & Infections",
    description: "Clinical evaluation and in-house blood testing for viral fevers, dengue, malaria, typhoid, and seasonal infections.",
    metaDescription:
      "Dengue, typhoid, malaria & viral fever care in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. Same-day pathology lab & 24-hour emergency. ₹100 OPD.",
    hindiSummary:
      "वायरल बुखार, डेंगू, टाइफाइड, मलेरिया और मौसमी संक्रमण के लिए सहारनपुर चैरिटेबल हॉस्पिटल में इन-हाउस पैथोलॉजी लैब (अधिकांश रिपोर्ट उसी दिन), जनरल मेडिसिन OPD (11:00–2:00) और 24×7 इमरजेंसी सुविधा उपलब्ध है। पहली OPD फीस ₹100।",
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
        question: "Are dengue, malaria, and typhoid tests available at Charitable Hospital Saharanpur?",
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
    title: "Routine Health Check-ups",
    description:
      "Health assessments and screening recommendations based on your age and risk factors.",
    metaDescription:
      "Routine adult health check-ups in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. Physician review with CBC, sugar, lipid, thyroid & ECG. ₹100 OPD.",
    hindiSummary:
      "उम्र और स्वास्थ्य जोखिम के अनुसार नियमित हेल्थ चेकअप (CBC, शुगर, कोलेस्ट्रॉल, लिवर, किडनी, थायरॉयड और ECG) और फिजिशियन समीक्षा सहारनपुर चैरिटेबल हॉस्पिटल में उपलब्ध है। सुबह की OPD 11:00–2:00 बजे; पहली फीस ₹100।",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop",
    symptoms: [
      "No recent health check-up in the last year",
      "Family history of diabetes, heart disease, or cancer",
      "Age 40 or above",
      "Smoking, obesity, or a sedentary lifestyle",
      "Needing a medical check for work or travel",
    ],
    content: [
      {
        heading: "Why Regular Check-ups Matter",
        body: "Many conditions such as high blood pressure, diabetes, and high cholesterol do not cause symptoms in the early stages. Regular check-ups can detect them early, when they are easiest to manage.",
      },
      {
        heading: "What a Check-up May Include",
        body: "A routine check-up usually includes a physical examination, blood pressure, weight and BMI, and blood tests for sugar, cholesterol, kidney, liver, and thyroid function. Other tests such as ECG may be added based on your age and risk.",
      },
      {
        heading: "Screening Based on Your Age and Risk",
        body: "The tests you need depend on your age, gender, family history, and lifestyle. Your physician will recommend a suitable screening plan rather than a one-size-fits-all package.",
      },
      {
        heading: "How Often Should You Get Checked?",
        body: "Many healthy adults benefit from a yearly check-up, while people with existing conditions may need more frequent follow-up. Your doctor can suggest a schedule that fits you.",
      },
      {
        heading: "Preparing for Your Check-up",
        body: "Follow any fasting instructions given by the clinic, carry earlier reports and a list of your medicines, and note any symptoms you want to discuss.",
      },
    ],
    faqs: [
      {
        question: "What is included in a routine health check-up at Charitable Hospital Saharanpur?",
        answer: "Depending on your age and risk factors, your physician may advise CBC, fasting blood sugar, HbA1c, lipid profile, liver and kidney function tests, thyroid (TSH), and ECG.",
      },
      {
        question: "Do I need an appointment for a routine physician check-up?",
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
    metaDescription:
      "Thyroid (TSH, T3, T4) & cholesterol care in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road. In-house lab testing and morning physician OPD ₹100.",
    hindiSummary:
      "थायरॉयड (हाइपो/हाइपरथायरॉयडिज्म) और बढ़े हुए कोलेस्ट्रॉल के लिए इन-हाउस TSH व लिपिड प्रोफाइल जांच तथा नियमित दवा समीक्षा सहारनपुर चैरिटेबल हॉस्पिटल में सुबह 11:00–2:00 बजे उपलब्ध है। पहली OPD फीस ₹100।",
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
        answer: "Yes. Charitable Hospital Saharanpur offers in-house thyroid function (TSH, T3, T4) and lipid profile blood tests, with physician review during morning OPD (11:00 AM to 2:00 PM).",
      },
      {
        question: "How often should thyroid and cholesterol levels be rechecked?",
        answer: "Thyroid levels are typically rechecked every 6–12 weeks after dose adjustments, and lipid profiles every 3–6 months as advised by your general physician.",
      },
    ],
  },
  {
    id: "05",
    slug: "respiratory-older-adult-care",
    track: "Internal Medicine",
    title: "Respiratory Infections & Older Adult Care",
    description:
      "Evaluation and ongoing follow-up for respiratory and chest infections as well as general health concerns in older adults.",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1170&auto=format&fit=crop",
    metaDescription:
      "Respiratory and chest infection evaluation and medical care for older adults at Charitable Hospital General Medicine, Saharanpur.",
    hindiSummary:
      "लगातार खांसी, सीने में संक्रमण, सांस फूलने और बुजुर्गों की बहु-रोग देखभाल (BP, शुगर, कमजोरी व दवा समीक्षा) के लिए सहारनपुर चैरिटेबल हॉस्पिटल में इन-हाउस एक्स-रे, ECG व पैथोलॉजी के साथ जनरल मेडिसिन OPD उपलब्ध है। पहली फीस ₹100।",
    faqs: [
      {
        question: "Are X-ray and digital ECG available for chest symptoms?",
        answer: "Yes. Digital X-ray, digital ECG, and in-house pathology are available at Saharanpur Charitable Hospital, with most reports issued the same day.",
      },
      {
        question: "When should breathlessness or chest pain be treated as an emergency?",
        answer: "Chest pain or sudden breathlessness requires immediate evaluation. Come directly to the 24-hour emergency department without waiting for an OPD slot.",
      },
    ],
    symptoms: [
      "Persistent cough, phlegm, or wheezing",
      "Shortness of breath or chest discomfort",
      "Fever with chills and body ache",
      "Fatigue, weakness, or multiple chronic medicines in older adults",
      "Swelling of feet or fluctuating blood pressure and sugar",
    ],
    content: [
      {
        heading: "Respiratory Infections and Older Adult Health",
        body: "Chest infections, seasonal coughs, bronchitis, and overlapping chronic conditions in older adults benefit from careful clinical review and coordinated follow-up rather than repeated self-medication.",
      },
      {
        heading: "Warning Signs Requiring Prompt Care",
        body: "Come directly to the 24-hour emergency department for chest pain, sudden or worsening breathlessness, confusion, bluish lips, high persistent fever, or severe weakness.",
      },
      {
        heading: "In-House Diagnostics at Charitable Hospital",
        body: "Evaluation may include physical examination, blood tests (CBC, blood sugar, kidney and liver panels), digital chest X-ray, and digital ECG. All of these are available in-house, and most reports are issued the same day.",
      },
      {
        heading: "Coordinated Care for Senior Citizens",
        body: "Older adults often manage diabetes, high blood pressure, thyroid concerns, and multiple daily prescriptions together. Regular physician review helps avoid duplicate medicines, monitor kidney and heart health, and adjust doses safely.",
      },
      {
        heading: "What to Bring to Your OPD Visit",
        body: "Bring all current medicine strips or prescriptions, earlier blood test and ECG reports, and a photo ID. Dr. Rajendran Pillai conducts morning OPD from 11:00 AM to 2:00 PM at Charitable Hospital, Jail Chungi, Dehradun Road.",
      },
    ],
  },
    ],
     why: {
    title: "General Medicine Facilities & Care",
    subtitle: "In-house diagnostics, adult chronic care, and 24-hour emergency support",
    points: [
      "In-house pathology (CBC, HbA1c, lipid profile, thyroid function, dengue, typhoid, malaria) with most reports issued the same day",
      "Digital ECG, digital X-ray, inpatient beds, and 24-hour emergency cover",
      "Consultant: Dr. Rajendran Pillai (MBBS, MD General Medicine) — OPD 11:00 AM–2:00 PM",
      "Consultation ₹100 first visit; ₹50 follow-up (only within 7 days of first visit); walk in to the OPD desk or call +91 89288 72030",
    ],
  },
  steps: {
    title: "How to Plan Your Visit",
    items: [
      {
        title: "Walk In or Call to Book",
        description:
          "Register at the OPD desk between 11:00 AM and 2:00 PM, call +91 89288 72030, or book online.",
      },
      {
        title: "Consult Your Physician",
        description:
          "Your doctor reviews your symptoms and history, examines you, and advises any in-house tests needed.",
      },
      {
        title: "Follow Your Care Plan",
        description:
          "Receive a clear plan with medication, lifestyle guidance, and regular follow-up.",
      },
    ],
  },
    faqs: [
      {
        question: "Are blood tests done at the hospital?",
        answer: "Yes. Our pathology laboratory is in-house, and we issue most reports the same day.",
      },
      {
        question: "Can I come for a fever at night?",
        answer: "Yes. Our emergency department is open 24 hours, and no appointment is needed.",
      },
      {
        question: "Do you manage diabetes and blood pressure long term?",
        answer: "Yes. We provide regular review, monitoring, and follow-up for both.",
      },
      {
        question: "What are the General Medicine OPD timings and consultation fee?",
        answer: "Dr. Rajendran Pillai (MBBS, MD General Medicine) conducts OPD from 11:00 AM to 2:00 PM. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if the patient returns within 7 days of the first visit.",
      },
    ],
  },
  {
    id: 5,
    slug: "general-surgery",
    title: "General and Laparoscopic Surgery",
    seoTitle: "General & Laparoscopic Surgery in Saharanpur – Hernia & Piles",
    h1: "General Surgery in Saharanpur",
    subtitle: "Open & Laparoscopic Surgical Care",
    keywords: [],
    doctorSlug: "dr-ratnakar",
    doctorSlugs: ["dr-ratnakar"],
    description:
      "Our surgical department performs planned and emergency general surgery by both open and laparoscopic methods.",
    introDetails:
      "Dr. Ratnakar (MBBS, MS General Surgery) conducts evening OPD from 4:00 PM to 6:00 PM, with 24-hour casualty assessment for surgical emergencies. Operating theatres, inpatient beds, ICU, ultrasound, and in-house lab are available on site.",
    metaDescription:
      "Open & laparoscopic surgery for hernia, gallstones & piles with Dr. Ratnakar (MS) at Saharanpur Charitable Hospital. ₹100 OPD & free meals for patients.",
    hindiSummary:
      "सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) के जनरल एवं लेप्रोस्कोपिक सर्जरी विभाग में हर्निया, पित्त की पथरी (गॉलब्लैडर), अपेंडिक्स, बवासीर (पाइल्स), फिशर, फिस्टुला और 24×7 इमरजेंसी सर्जरी की सुविधा उपलब्ध है। ओपन और लेप्रोस्कोपिक दोनों पद्धतियों से सर्जरी की जाती है। OPD समय: शाम 4:00–6:00; पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है।",
    discount: "₹100 First Visit",
    highlights: [
      { label: "First Visit OPD", value: "₹100" },
      { label: "Follow-Up (7 Days)", value: "₹50" },
      { label: "Evening OPD", value: "4:00 PM–6:00 PM" },
      { label: "Surgical Care", value: "Open & Laparoscopic OT" },
    ],
    icon: Activity,
    images: [
      '/services/general_surgery_saharanpurCharitable_hospital.jpg',
      '/services/general-surgery-department-saharanpur-charitable-hospital.jpg'
    ],
    tags: ["Laparoscopy", "Hernia Repair", "Appendectomy"],
    problems: [
    {
    id: "01",
    slug: "hernia-gallstones",
    track: "Abdominal Surgery",
    title: "Hernia & Gallstones",
    description: "Evaluation and open or laparoscopic surgical care for abdominal wall hernias and symptomatic gallstones.",
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop",
    metaDescription: "Hernia repair (open and laparoscopic) and laparoscopic gallbladder stone removal at Charitable Hospital General Surgery, Saharanpur.",
    hindiSummary:
      "हर्निया (पेट या कमर में उभार) और पित्त की पथरी (गॉलब्लैडर स्टोन) की जांच तथा ओपन व लेप्रोस्कोपिक सर्जरी सहारनपुर चैरिटेबल हॉस्पिटल में उपलब्ध है। इन-हाउस अल्ट्रासाउंड व आयुष्मान भारत PM-JAY सुविधा। डॉ. रत्नाकर OPD शाम 4:00–6:00 बजे; पहली फीस ₹100।",
    relatedProcedureSlugs: [
      "hernia-repair-surgery",
      "laparoscopic-gallbladder-removal",
    ],
    faqs: [
      {
        question: "When is a hernia an emergency?",
        answer: "A hernia that becomes hard, tender, or cannot be pushed back—especially with vomiting or severe pain—needs emergency care.",
      },
      {
        question: "Do all gallstones need surgery?",
        answer: "No. Surgery is usually considered when gallstones cause repeated pain, inflammation, infection, or bile duct complications. Stones without symptoms are often monitored.",
      },
      {
        question: "How are hernias and symptomatic gallstones treated?",
        answer: "Hernias are generally treated with open or laparoscopic surgical repair (often with mesh). Symptomatic gallstones are commonly treated with laparoscopic gallbladder removal (cholecystectomy). Suitability depends on clinical assessment.",
      },
    ],
    symptoms: [
      "A bulge or lump in the groin or abdomen that increases on coughing or lifting",
      "Sudden pain in the upper right or middle abdomen after fatty meals",
      "Pain spreading to the back or right shoulder",
      "Nausea, vomiting, bloating, or indigestion",
      "Fever with abdominal pain or yellowing of the skin or eyes",
    ],
    content: [
      {
        heading: "What Are a Hernia and Gallstones?",
        body: "A hernia occurs when an organ or tissue pushes through a weak area of the abdominal wall, forming a bulge. Gallstones are hard mineral deposits that form in the gallbladder and may cause episodes of pain, inflammation (cholecystitis), or bile duct blockage.",
      },
      {
        heading: "Common Causes and Risk Factors",
        body: "Hernias may be linked to heavy lifting, chronic cough, constipation, obesity, or previous abdominal surgery. Gallstones are more common with obesity, rapid weight loss, family history, and in women.",
      },
      {
        heading: "Symptoms You Should Not Ignore",
        body: "A hernia that becomes hard, tender, or irreducible—especially with vomiting—requires emergency evaluation. Severe constant upper abdominal pain, fever with chills, or yellowing of the eyes and skin also needs urgent hospital assessment.",
      },
      {
        heading: "How Are They Diagnosed?",
        body: "A surgeon examines the abdomen and may advise in-house ultrasound and blood tests. Gallstones are commonly confirmed on ultrasound, and hernias are usually diagnosed on clinical examination.",
      },
      {
        heading: "Treatment Options (Open & Laparoscopic Surgery)",
        body: "Hernias are generally repaired by open or laparoscopic surgery, often using surgical mesh. Symptomatic gallstones are commonly treated by laparoscopic cholecystectomy (gallbladder removal through small incisions with a camera). Suitability, risks, and post-operative diet and activity guidance are discussed individually by your surgeon. For a stage-by-stage guide on stitch removal, lifting precautions, and hernia surgery recovery time, read our hernia repair procedure guide.",
        inlineLinks: [
          {
            text: "hernia surgery recovery time",
            href: "/procedure/hernia-repair-surgery#hernia-surgery-recovery-time",
          },
        ],
      },
      {
        heading: "Preparing for Your Surgical Consultation",
        body: "Bring your ultrasound report, blood tests, and Ayushman Bharat PM-JAY or health insurance card if applicable. Dr. Ratnakar conducts evening surgical OPD from 4:00 PM to 6:00 PM at Charitable Hospital, Jail Chungi, Dehradun Road.",
        inlineLinks: [
          {
            text: "Dr. Ratnakar",
            href: "/doctor/dr-ratnakar",
          },
        ],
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
    metaDescription: "Piles and anal fissure evaluation and treatment in Saharanpur, from diet and medicines to procedures when needed. Charitable Hospital General Surgery, ₹100 OPD.",
    hindiSummary:
      "बवासीर (पाइल्स), फिशर और फिस्टुला के कारण मल त्याग के समय खून आना, दर्द या सूजन का परामर्श सहारनपुर चैरिटेबल हॉस्पिटल के जनरल सर्जरी विभाग में उपलब्ध है। शुरुआती मामलों में आहार व दवा, और आवश्यक होने पर सर्जिकल उपचार किया जाता है। शाम OPD 4:00–6:00 बजे; पहली फीस ₹100।",
    relatedProcedureSlugs: ["proctology-procedures"],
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
        body: "Constipation, straining, a low-fiber diet, sitting for long periods, pregnancy, and chronic diarrhoea can contribute. Improving bowel habits is often the first step in treatment.",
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
    metaDescription: "Appendicitis evaluation & surgery (laparoscopic or open) in Saharanpur at Charitable Hospital, Jail Chungi, Dehradun Road, with 24/7 emergency. ₹100 OPD.",
    hindiSummary:
      "पेट के निचले दाहिने हिस्से में तेज दर्द, बुखार और उल्टी अपेंडिसाइटिस के लक्षण हो सकते हैं। सहारनपुर चैरिटेबल हॉस्पिटल में 24×7 इमरजेंसी जांच, इन-हाउस अल्ट्रासाउंड और ओपन व लेप्रोस्कोपिक अपेंडिक्स सर्जरी की सुविधा उपलब्ध है।",
    relatedProcedureSlugs: ["appendectomy"],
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
    slug: "surgical-emergencies-abdominal-pain",
    track: "Emergency Surgery",
    title: "Surgical Emergencies & Abdominal Pain",
    description:
      "24-hour surgical assessment for acute abdominal pain, obstructed hernias, abscesses, and surgical trauma.",
    img: "/services/general_surgery_saharanpurCharitable_hospital.jpg",
    metaDescription:
      "24-hour surgical emergency assessment for acute abdominal pain and trauma at Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur.",
    hindiSummary:
      "अचानक तेज पेट दर्द, फंसा हुआ हर्निया, अपेंडिक्स, आंत की रुकावट या दुर्घटना की चोट के लिए सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) में 24 घंटे इमरजेंसी सर्जिकल जांच, ऑपरेशन थिएटर, ICU, अल्ट्रासाउंड और लैब उपलब्ध है।",
    relatedProcedureSlugs: [
      "appendectomy",
      "hernia-repair-surgery",
      "laparoscopic-gallbladder-removal",
    ],
    faqs: [
      {
        question: "What happens in a surgical emergency at night?",
        answer: "Come directly to the casualty department. Surgical assessment is available at any hour.",
      },
      {
        question: "Are pre-surgery blood tests, ultrasound, and X-ray available in-house?",
        answer: "Yes. Blood tests, ultrasound, and X-ray are all available in-house.",
      },
    ],
    symptoms: [
      "Sudden or worsening severe abdominal pain",
      "Persistent vomiting or inability to pass stool or gas",
      "A painful, hard lump in the groin or abdomen",
      "Abdominal injury following a fall or road accident",
      "High fever with abdominal tenderness or swelling",
    ],
    content: [
      {
        heading: "When Abdominal Pain Needs Surgical Assessment",
        body: "Severe or rapidly worsening abdominal pain, obstructed or irreducible hernias, acute appendicitis, perforated ulcers, painful abscesses, and blunt or penetrating abdominal trauma require prompt surgical evaluation.",
      },
      {
        heading: "Warning Signs Not to Ignore",
        body: "Do not delay hospital care or mask symptoms with repeated painkillers if you notice sudden rigid abdominal pain, persistent vomiting, inability to pass stool or gas, a hard tender groin swelling, or high fever with abdominal tenderness.",
      },
      {
        heading: "24-Hour Casualty & In-House Diagnostics",
        body: "Come directly to the casualty department at Jail Chungi, Dehradun Road at any hour without an appointment. In-house blood tests, ultrasound, digital X-ray, operating theatres, inpatient beds, and ICU support are available on site.",
      },
      {
        heading: "Open & Laparoscopic Emergency Surgery",
        body: "Depending on clinical findings and stability, your surgeon determines whether observation, intravenous fluids and antibiotics, or urgent open or laparoscopic surgery is appropriate.",
      },
      {
        heading: "Insurance, Ayushman PM-JAY & Direct Helpline",
        body: "Most eligible surgical procedures are covered under Ayushman Bharat PM-JAY and major cashless insurers. For urgent guidance on your way to the hospital, call our 24-hour helpline at +91 89288 72030.",
      },
    ],
  },
    ],
       why: {
    title: "Surgical Facilities & Care",
    subtitle: "Planned and emergency open and laparoscopic surgery in Saharanpur",
    points: [
      "Operating theatres, inpatient beds, intensive care, and in-house pathology, X-ray, ECG, and ultrasound (most reports issued the same day)",
      "Every admitted patient receives three meals a day, at no charge",
      "Open and laparoscopic surgery for hernia, gallstones, appendicitis, and proctology",
      "Emergency surgical assessment available 24 hours via the casualty department",
      "Consultant: Dr. Ratnakar (OPD 4:00 PM–6:00 PM); ₹100 first visit, ₹50 follow-up (only within 7 days of first visit); PM-JAY empanelled",
    ],
  },
  steps: {
    title: "How to Plan Your Visit",
    items: [
      {
        title: "Walk In or Call to Book",
        description:
          "Register at the OPD desk between 4:00 PM and 6:00 PM, call +91 89288 72030, or book online. For emergencies, come directly to casualty 24/7.",
      },
      {
        title: "Consult Your Surgeon",
        description:
          "Your surgeon examines you, reviews reports, and advises any in-house blood tests, ultrasound, or X-ray needed.",
      },
      {
        title: "Plan Your Treatment",
        description:
          "Receive a clear non-surgical or surgical plan, pre-authorisation guidance for PM-JAY/insurance, and follow-up instructions.",
      },
    ],
  },
    faqs: [
      {
        question: "Is surgery covered under Ayushman Bharat?",
        answer: "Most general surgical procedures are covered under PM-JAY for eligible patients. Bring your Ayushman card and a photo identity document.",
      },
      {
        question: "Are pre-surgery tests done here?",
        answer: "Yes. Blood tests, ultrasound, and X-ray are all available in-house.",
      },
      {
        question: "What happens in a surgical emergency at night?",
        answer: "Come directly to the casualty department. Surgical assessment is available at any hour.",
      },
      {
        question: "Are both open and laparoscopic surgery available?",
        answer: "Yes. Our surgical department performs planned and emergency general surgery by both open and laparoscopic methods. Suitability and recovery plans are discussed individually by your surgeon.",
      },
      {
        question: "What are the General Surgery OPD timings and consultation fee?",
        answer: "Dr. Ratnakar (MBBS, MS General Surgery) conducts OPD from 4:00 PM to 6:00 PM. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if the patient returns within 7 days of the first visit.",
      },
    ]
  },
];

export function getServiceBySlug(slug: string) {
  return servicesData.find((s) => s.slug === slug);
}
  