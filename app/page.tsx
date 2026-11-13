import Hero from "@/components/(Homepage)/Hero";
import Image from "next/image";
import PatientStories from "../components/(Homepage)/PatientStories";
import ServicesGrid from "@/components/(Homepage)/ServicesGrid";
import DoctorsSection from "@/components/(Homepage)/DoctorsSection";
import Footer from "@/components/(Homepage)/Footer";
import ValueWeProvide from "@/components/(Homepage)/ValueWeProvide";
import TreatmentResults from "@/components/(Homepage)/TreatmentResult";
import ContactSection from "@/components/(Homepage)/ContactSection";
import BookingSection from "@/components/(Homepage)/BookAppointment";
import PatientTestimonials from "@/components/(Homepage)/Reviews";

export default function Home() {
  return (
<>
<Hero/>

<PatientStories  />


<ServicesGrid />
<TreatmentResults />
<PatientTestimonials />
     
<ValueWeProvide  />
<DoctorsSection />
{/* <ContactSection /> */}
<BookingSection />




</>
  );
}