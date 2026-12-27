export interface ProcedureSection {
  title: string;
  paragraphs: string[];
}

export interface ProcedureFaq {
  question: string;
  answer: string;
}

export interface RecoveryTimelineStep {
  timeframe: string;
  stage: string;
  summary: string;
}

export interface ProcedureRecoveryGuide {
  id: string;
  insertAfterSectionIndex?: number;
  heading: string;
  intro: string[];
  timelineHeading: string;
  timeline: RecoveryTimelineStep[];
  meshBlock: {
    heading: string;
    paragraphs: string[];
  };
  avoidBlock: {
    heading: string;
    intro: string;
    items: string[];
  };
  closingNote: string;
}

export interface Procedure {
  slug: string;
  heading: string;
  shortDescription: string;
  originalName: string;
  title: string;
  metaDescription: string;
  relatedProcedureSlugs?: string[];
  parentConditionSlug?: string;
  parentConditionLabel?: string;
  sections: ProcedureSection[];
  recoveryGuide?: ProcedureRecoveryGuide;
  faqs: ProcedureFaq[];
}

export const proceduresData: Procedure[] = 
[
  {
    "slug": "above-elbow-full-plaster",
    "heading": "Above-elbow Full Plaster for Arm Fractures in Saharanpur",
    "shortDescription": "An above-elbow plaster cast stabilises the upper arm, elbow, forearm, and wrist after a fracture or suitable soft-tissue injury. By limiting movement at the elbow, it helps keep the bone or injured tissues in a healing position.",
    "originalName": "Above-elbow full plaster",
    "title": "Above-elbow Full Plaster for Arm Fractures in Saharanpur",
    "metaDescription": "Above-elbow full plaster cast for arm and elbow fractures at Charitable Hospital, Saharanpur. Learn when it is advised, cast care, and warning signs.",
    "sections": [
      {
        "title": "When it may be needed",
        "paragraphs": [
          "An orthopaedic specialist may recommend this cast after a fracture has been aligned or when immobilisation is necessary for the injury to heal. It is not suitable merely because of pain; the need is based on examination, X-rays, the injury pattern, and the stability of the fracture."
        ]
      },
      {
        "title": "How the cast is applied",
        "paragraphs": [
          "The skin and limb are checked before padding and plaster are shaped around the upper arm and hand. The cast is moulded carefully, not pulled tightly, so blood flow and sensation remain normal. If swelling may increase, the treating team may monitor the limb or use a split-cast approach."
        ]
      },
      {
        "title": "Aftercare and warning signs",
        "paragraphs": [
          "The fingers should remain mobile unless otherwise instructed, and the cast should be kept dry and undamaged. Swelling, increasing pain, numbness, tingling, blue or pale fingers, reduced finger movement, fever, bad odour, or a cast that becomes loose or too tight require prompt reassessment.",
          "Dr. Saamarthya Gupta, Orthopaedic Specialist, and the orthopaedic team at Saharanpur Charitable Hospital And Research Institute assess arm injuries and provide follow-up care in Saharanpur. Casting alone does not confirm that the fracture is healed; repeat examination and imaging are needed before the cast is removed."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can an above-elbow cast be removed at home?",
        "answer": "No. Cutting or modifying the cast without clinical supervision can change alignment or expose the skin and should be avoided."
      },
      {
        "question": "Why does the elbow need to be held still?",
        "answer": "Movement of the elbow can disturb a fracture or allow the forearm to rotate. The cast prevents that movement so healing can proceed in the intended position."
      }
    ]
  },
  {
    "slug": "above-knee-full-plaster",
    "heading": "Above-knee Plaster Cast for Leg and Knee Injuries",
    "shortDescription": "An above-knee full plaster cast keeps the knee, lower leg, and ankle from moving. It is used when a fracture or severe injury needs control of the leg above and below the affected area.",
    "originalName": "Above-knee full plaster",
    "title": "Above-Knee Plaster Cast for Leg Fractures in Saharanpur",
    "metaDescription": "Above-knee plaster cast for knee and leg fractures at Charitable Hospital, Saharanpur. Indications, weight-bearing guidance, and follow-up care.",
    "relatedProcedureSlugs": [
      "below-knee-full-plaster",
      "closed-fracture-reduction-pop",
      "long-bone-orif"
    ],
    "parentConditionSlug": "fractures-trauma",
    "parentConditionLabel": "Fractures & Trauma",
    "sections": [
      {
        "title": "When it may be used",
        "paragraphs": [
          "The cast may be considered for selected fractures or injuries of the knee or upper/lower leg. It may also be used after closed reduction to maintain alignment. Unlike a below-knee cast, which leaves the knee free, an above-knee plaster cast immobilises the knee joint as well as the lower leg and ankle. The decision depends on X-ray findings and the stability of the limb."
        ]
      },
      {
        "title": "How it works",
        "paragraphs": [
          "Padding and plaster extend from the upper thigh to the foot. The cast prevents the knee, ankle, and part of the foot from moving. It may be necessary to limit weight-bearing until the orthopaedic team determines that it is safe."
        ]
      },
      {
        "title": "What patients should monitor",
        "paragraphs": [
          "Keep the cast dry and support the limb to reduce swelling. Return for urgent review if there is severe or worsening pain, marked swelling, colour changes, numbness, warmth, fever, drainage, a foul odour, or pressure over a bony area. Skin irritation around the edges should not be ignored.",
          "Saharanpur Charitable Hospital And Research Institute provides orthopaedic assessment and follow-up in Saharanpur, with in-house digital X-ray (most reports issued the same day) and 24/7 emergency fracture evaluation. Planned Orthopaedics OPD runs Monday to Saturday with Dr. Saamarthya Gupta (11:00 AM–2:00 PM) and Dr. Himanshu Verma (5:00 PM–7:00 PM); the first-visit fee is ₹100 (₹50 follow-up within 7 days)."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I walk while wearing an above-knee cast?",
        "answer": "Only if the treating team confirms that weight-bearing is safe and provides instructions or a walking aid."
      },
      {
        "question": "How long must the cast remain?",
        "answer": "The duration varies with age, bone, fracture stability, and healing progress. It is removed only after clinical and imaging review."
      },
      {
        "question": "What is the difference between an above-knee and below-knee plaster cast?",
        "answer": "An above-knee plaster cast extends from the upper thigh to the foot to hold the knee, lower leg, and ankle still, while a below-knee cast stops below the knee so the knee can bend. The fracture location and stability determine which cast is suitable."
      },
      {
        "question": "Are digital X-rays and urgent cast reviews available at Saharanpur Charitable Hospital?",
        "answer": "Yes. Digital X-ray is available in-house with most reports issued the same day, and urgent trauma or cast reassessment is available through the 24/7 emergency department."
      }
    ]
  },
  {
    "slug": "diagnostic-arthroscopy",
    "heading": "Diagnostic Arthroscopy for Unexplained Joint Problems",
    "shortDescription": "Diagnostic arthroscopy uses a small camera inserted through tiny incisions to examine the inside of a joint. It allows the orthopaedic surgeon to assess cartilage, ligaments, joint lining, and loose tissue when symptoms do not match the findings of examination or imaging.",
    "originalName": "Arthroscopy, diagnostic",
    "title": "Diagnostic Arthroscopy for Unexplained Joint Problems in Saharanpur",
    "metaDescription": "Diagnostic arthroscopy for unexplained joint pain, swelling, or locking at Charitable Hospital, Saharanpur. Overview, procedure steps, and aftercare.",
    "sections": [
      {
        "title": "When it may be considered",
        "paragraphs": [
          "The procedure may be discussed for persistent joint pain, swelling, locking, catching, or instability after non-invasive evaluation. It is generally not the first step and is used when the diagnosis remains uncertain or the likely findings could change treatment."
        ]
      },
      {
        "title": "What happens during the procedure",
        "paragraphs": [
          "The joint is examined with a small arthroscope, while the surrounding structures are assessed from the camera image. Small surgical instruments may be used through separate openings if a therapeutic step is planned or if a tissue sample or loose fragment is found. The exact plan should be confirmed before the procedure."
        ]
      },
      {
        "title": "Aftercare",
        "paragraphs": [
          "The small wounds are covered with dressings. Temporary swelling or soreness can occur; activity restrictions depend on the joint and findings. The care team may advise rest, elevation, medication, physiotherapy, or further treatment based on what is seen.",
          "Dr. Saamarthya Gupta's orthopaedic practice includes arthroscopic joint surgery. At Saharanpur Charitable Hospital And Research Institute, diagnostic arthroscopy can be discussed as part of a complete assessment rather than as a routine test for every joint pain."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does diagnostic arthroscopy treat the problem?",
        "answer": "It can confirm a diagnosis and may reveal findings that require operative arthroscopy. A therapeutic repair is performed only when it is appropriate and included in the surgical plan."
      },
      {
        "question": "What are the common concerns?",
        "answer": "Bleeding, infection, stiffness, wound problems, nerve or blood-vessel injury, blood clots, or incomplete relief are uncommon risks that should be discussed for the specific joint."
      }
    ]
  },
  {
    "slug": "operative-arthroscopy",
    "heading": "Keyhole Arthroscopy for Joint Treatment",
    "shortDescription": "Operative arthroscopy is a minimally invasive joint procedure that uses a camera and specialised instruments through small openings. It is used to treat selected cartilage, ligament, meniscal, bony, or joint-lining problems identified during diagnosis.",
    "originalName": "Arthroscopy, operative",
    "title": "Keyhole Arthroscopy for Joint Treatment in Saharanpur",
    "metaDescription": "Keyhole operative arthroscopy for meniscus, cartilage, and ligament problems at Charitable Hospital, Saharanpur. Procedure details, recovery, and risks.",
    "sections": [
      {
        "title": "What can be treated",
        "paragraphs": [
          "The surgical plan is determined by the joint and the findings. It may include removing or smoothing damaged tissue, repairing a structure, removing a loose fragment, or addressing a specific source of mechanical symptoms. The procedure is not interchangeable with open surgery, and not every joint problem can be treated arthroscopically."
        ]
      },
      {
        "title": "Procedure and recovery",
        "paragraphs": [
          "The surgeon makes small incisions and fills or irrigates the joint to improve visibility. After the planned repair or trimming, the instruments are removed and the wounds are closed. Recovery varies with the procedure performed, with physiotherapy often used to restore movement and strength."
        ]
      },
      {
        "title": "Risks and considerations",
        "paragraphs": [
          "As with surgery, risks can include infection, bleeding, stiffness, nerve irritation, blood clots, instrument complications, and recurrence or incomplete improvement. The orthopaedic team should explain the benefits and alternatives for the individual diagnosis.",
          "At Saharanpur Charitable Hospital And Research Institute, patients can consult Dr. Saamarthya Gupta, an orthopaedic and joint replacement specialist, for evaluation of joint problems that may benefit from arthroscopic assessment or treatment."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When might physiotherapy be needed?",
        "answer": "It is commonly recommended after operative arthroscopy to protect healing tissues and rebuild range of motion, strength, and balance."
      },
      {
        "question": "Can the surgeon decide on additional treatment during the procedure?",
        "answer": "Only if a preapproved plan allows it or if unexpected findings require a clinical decision. The patient should understand the possible steps beforehand when these options are foreseeable."
      }
    ]
  },
  {
    "slug": "joint-aspiration-injection",
    "heading": "Joint Aspiration and Intra-articular Injection in Saharanpur",
    "shortDescription": "Joint aspiration removes fluid from a swollen joint with a needle, while an intra-articular injection places selected medicine inside the joint. The two procedures may be performed separately or together after the cause of the swelling or pain has been assessed.",
    "originalName": "Aspiration or intra-articular injection",
    "title": "Joint Aspiration and Intra-articular Injection in Saharanpur",
    "metaDescription": "Joint aspiration and intra-articular injection for swollen or painful joints at Charitable Hospital, Saharanpur. Indications, procedure, and safety guidance.",
    "sections": [
      {
        "title": "Why they may be advised",
        "paragraphs": [
          "Aspiration can relieve pressure and allows fluid to be examined for infection, crystals, blood, or other abnormal causes. An injection may be used for suitable inflammatory or degenerative joint conditions, but the medicine, dose, and expected benefit must be decided by the treating orthopaedic or medical specialist."
        ]
      },
      {
        "title": "How the procedure is performed",
        "paragraphs": [
          "The skin is cleaned and, if needed, local anaesthetic is used. A needle is placed into the joint under standard sterile technique. Ultrasound or landmark guidance may be used depending on the joint. The area is observed for a short period afterward."
        ]
      },
      {
        "title": "Important considerations",
        "paragraphs": [
          "Joint injection is not appropriate in every condition. Infection around or inside the joint, allergies, bleeding disorders, certain medicines, and repeated steroid injections require specific review. Temporary soreness or swelling can occur. Increasing pain, redness, fever, or drainage after the procedure needs prompt medical attention.",
          "Dr. Saamarthya Gupta offers orthopaedic evaluation and joint care at Saharanpur Charitable Hospital And Research Institute. The decision to aspirate or inject is based on the diagnosis and clinical condition, not on pain alone."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Will one injection cure arthritis?",
        "answer": "No. An injection may reduce symptoms for a period, but it does not reverse all joint damage or replace broader treatment such as activity modification and physiotherapy."
      },
      {
        "question": "Why may fluid be sent for testing?",
        "answer": "Testing may identify infection or crystals and help guide the next step. It is particularly important when a swollen joint may be infected or the diagnosis is uncertain."
      }
    ]
  },
  {
    "slug": "colles-wrist-fracture-cast",
    "heading": "Colles Wrist Fracture Cast and Forearm Immobilisation",
    "shortDescription": "A below-elbow plaster, often used after a Colles fracture, stabilises the wrist and forearm while leaving the elbow free. It is applied after the broken wrist is checked and aligned.",
    "originalName": "Below-elbow plaster (Colles fracture)",
    "title": "Colles Wrist Fracture Cast and Forearm Immobilisation in Saharanpur",
    "metaDescription": "Below-elbow plaster cast for Colles wrist fractures at Charitable Hospital, Saharanpur. Cast care, finger mobility, warning signs, and X-ray follow-up.",
    "sections": [
      {
        "title": "What to expect",
        "paragraphs": [
          "The cast supports the wrist and forearm and helps maintain the corrected position. It is adjusted to the swelling, wrist angle, and fracture pattern. X-rays are used to confirm alignment; a cast is not a substitute for an accurate reduction and follow-up."
        ]
      },
      {
        "title": "Care during healing",
        "paragraphs": [
          "Keep the cast dry and avoid placing weight or objects inside it. Gentle elbow and shoulder movement may help prevent stiffness, if the orthopaedic team approves. Finger movement and hand elevation can reduce swelling."
        ]
      },
      {
        "title": "Warning signs",
        "paragraphs": [
          "Seek prompt care for severe or worsening pain, numbness, tingling, cold or discoloured fingers, a tight cast, increasing swelling, fever, drainage, or pressure sores. The cast may need to be split, replaced, or adjusted.",
          "Patients with wrist fractures in Saharanpur can be assessed by Dr. Saamarthya Gupta at Saharanpur Charitable Hospital And Research Institute. Follow-up X-rays and clinical checks are essential because fracture alignment and cast fit can change during healing."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Why is my wrist held in a bent position?",
        "answer": "The angle and position are chosen to maintain alignment for the specific fracture. It should not be changed by the patient."
      },
      {
        "question": "Is hand movement safe?",
        "answer": "Finger movement is usually encouraged, but activity beyond the instructions may disturb the fracture. Follow the written activity plan."
      }
    ]
  },
  {
    "slug": "below-knee-full-plaster",
    "heading": "Below-knee Plaster Cast for Ankle and Foot Injuries",
    "shortDescription": "A below-knee cast holds the ankle and foot steady while leaving the knee free. It is used for selected fractures and ligament injuries that require immobilisation.",
    "originalName": "Below-knee full plaster",
    "title": "Below-knee Plaster Cast for Ankle and Foot Injuries in Saharanpur",
    "metaDescription": "Below-knee full plaster cast for ankle and foot fractures or sprains at Charitable Hospital, Saharanpur. Fit, daily care, and when to seek urgent review.",
    "sections": [
      {
        "title": "When it is appropriate",
        "paragraphs": [
          "The orthopaedic team considers the injury location, stability, and whether the bone or ligament can heal with external support. A cast may follow closed reduction, but a fracture is not excluded by the ability to walk or by mild pain."
        ]
      },
      {
        "title": "Fit and daily care",
        "paragraphs": [
          "The cast should sit firmly but not press on nerves or bony areas. Keep it dry, avoid inserting objects beneath it, and use the recommended walking and elevation guidance. Swelling can make a cast feel tight, especially during the first few days."
        ]
      },
      {
        "title": "When to seek help",
        "paragraphs": [
          "New or worsening pain, numbness, pale or blue toes, excessive swelling, skin irritation, fever, odour, drainage, or a wet or cracked cast needs immediate attention. Repeat examinations and imaging confirm whether healing and alignment are progressing.",
          "Dr. Saamarthya Gupta provides orthopaedic assessment and trauma care at Saharanpur Charitable Hospital And Research Institute. The hospital location is Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I put weight on the injured foot?",
        "answer": "That depends on the diagnosis and the surgeon's instructions. The answer may be strict no weight-bearing or partial weight-bearing with a device."
      },
      {
        "question": "Should a below-knee cast include the toes?",
        "answer": "The exact shape depends on the fracture and the amount of stability required. A cast is changed or adjusted if circulation or skin care becomes unsafe."
      }
    ]
  },
  {
    "slug": "bone-grafting",
    "heading": "Bone Grafting for Fracture Healing and Bone Defects",
    "shortDescription": "Bone grafting places bone or a suitable graft material into a defect or around a bone that is not healing. The graft provides a structural scaffold and may encourage new bone formation.",
    "originalName": "Bone grafting",
    "title": "Bone Grafting for Fracture Healing and Bone Defects in Saharanpur",
    "metaDescription": "Orthopaedic bone grafting for non-healing fractures and bone defects at Charitable Hospital, Saharanpur. Indications, graft types, recovery, and risks.",
    "sections": [
      {
        "title": "When it may be considered",
        "paragraphs": [
          "A graft may be discussed for a fracture that has not united, a significant bone defect, failed healing, or selected reconstructive procedures. Imaging and blood or metabolic assessment may be needed before surgery because bone healing can be affected by infection, smoking, nutrition, and medical conditions."
        ]
      },
      {
        "title": "Types and technique",
        "paragraphs": [
          "The graft may come from the patient's own bone or from processed bone material, depending on the defect and surgical plan. The surgeon prepares the bone bed, places the graft or substitute, and may add plates, screws, or nails to stabilise the area."
        ]
      },
      {
        "title": "Recovery and risks",
        "paragraphs": [
          "The limb may need protection from load and movement for a period. Graft healing, fracture union, and the need for follow-up are checked with clinical examination and imaging. Risks include infection, graft failure, pain at a graft-donor site, bleeding, nerve injury, and continued nonunion.",
          "Patients in Saharanpur can discuss fracture or bone-healing problems with Dr. Saamarthya Gupta at Saharanpur Charitable Hospital And Research Institute. The option of grafting depends on the individual bone injury and not every unhealed fracture needs this procedure."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does bone grafting guarantee healing?",
        "answer": "No. It improves the conditions for healing but cannot guarantee union. A stable fixation, good blood supply, and medical care remain important."
      },
      {
        "question": "Is the graft always taken from the patient?",
        "answer": "No. Autograft, donor-derived bone, or substitutes may be considered according to the defect and surgeon's judgment."
      }
    ]
  },
  {
    "slug": "closed-reduction-dislocation",
    "heading": "Closed Reduction for a Dislocated Joint",
    "shortDescription": "Closed reduction moves a dislocated joint back into place without an open surgical incision. It is a time-sensitive orthopaedic procedure and is usually followed by immobilisation and X-ray confirmation.",
    "originalName": "Closed reduction of dislocation",
    "title": "Closed Reduction for a Dislocated Joint in Saharanpur",
    "metaDescription": "Closed reduction of dislocated joints at Charitable Hospital, Saharanpur. Safe hospital realignment, X-ray confirmation, immobilisation, and follow-up.",
    "sections": [
      {
        "title": "How it is done safely",
        "paragraphs": [
          "The clinician performs the maneuver with adequate pain control, sedation, or anaesthesia when needed. Traction and controlled movements are used according to the joint and the direction of dislocation. X-rays or other imaging confirm the joint is centered and assess associated fractures."
        ]
      },
      {
        "title": "After the reduction",
        "paragraphs": [
          "A splint or plaster may protect the joint while tissues settle. The affected limb is supported and monitored for circulation, sensation, and movement. Physiotherapy may be needed after the immobilisation period."
        ]
      },
      {
        "title": "Risks and limitations",
        "paragraphs": [
          "Attempting to reduce a joint outside a controlled setting can worsen fractures or damage nerves and blood vessels. Risks of the procedure include recurrent dislocation, stiffness, nerve injury, and damage within the joint. Emergency care is needed if circulation or sensation is affected.",
          "At Saharanpur Charitable Hospital And Research Institute, dislocations require prompt orthopaedic evaluation. Dr. Saamarthya Gupta, a specialist in orthopaedics and joint replacement, may assess the injury and determine whether closed reduction or further treatment is needed."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is a single X-ray always sufficient?",
        "answer": "An initial X-ray can show alignment, but additional views or post-reduction imaging may be needed to exclude fractures or confirm the joint is seated."
      },
      {
        "question": "What happens if the joint keeps dislocating?",
        "answer": "Further imaging and surgical discussion may be needed to address unstable ligaments or associated injuries."
      }
    ]
  },
  {
    "slug": "closed-fracture-reduction-pop",
    "heading": "Closed Fracture Reduction with Plaster of Paris",
    "shortDescription": "Closed reduction aligns a broken bone without opening the skin. A plaster of Paris cast is then applied to hold the corrected position while the fracture heals.",
    "originalName": "Closed reduction of fracture with POP",
    "title": "Closed Fracture Reduction with Plaster of Paris in Saharanpur",
    "metaDescription": "Closed fracture reduction with plaster of Paris (POP) cast at Charitable Hospital, Saharanpur. Candidate selection, procedure, follow-up X-rays, and risks.",
    "sections": [
      {
        "title": "How candidates are selected",
        "paragraphs": [
          "This method may suit fractures that can be aligned through external manipulation and remain stable in a cast. The decision depends on X-rays, age, fracture location, displacement, swelling, and skin condition."
        ]
      },
      {
        "title": "What the procedure involves",
        "paragraphs": [
          "Pain control or anaesthesia may be used while traction or manual pressure guides the bone segments into position. A cast is moulded around the limb, and a follow-up X-ray confirms alignment. The cast and limb must be checked regularly because swelling or healing can change the fit."
        ]
      },
      {
        "title": "Follow-up and risks",
        "paragraphs": [
          "The fracture may shift, fail to heal, heal in a poor position, or develop stiffness and swelling. Cast complications include pressure sores, skin irritation, tightness, or circulation problems. Repeat visits allow the team to detect these issues early.",
          "Patients seeking fracture care in Saharanpur can consult Dr. Saamarthya Gupta at Saharanpur Charitable Hospital And Research Institute. Open surgery may be considered if closed reduction is not possible or the fracture is unstable."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does closed mean non-surgical?",
        "answer": "Yes, the skin is not opened for the reduction. It may still require anaesthesia and a hospital procedure."
      },
      {
        "question": "Can the cast be removed when pain stops?",
        "answer": "No. The fracture may remain weak even after symptoms improve. Removal should follow orthopaedic assessment and imaging."
      }
    ]
  },
  {
    "slug": "laminectomy-disc-excision",
    "heading": "Laminectomy and Disc Excision for Nerve Compression",
    "shortDescription": "Laminectomy removes a small portion of vertebral bone to create more space around the spinal cord or nerve roots. Disc excision removes the part of a damaged disc that is pressing on a nerve.",
    "originalName": "Laminectomy or disc excision",
    "title": "Laminectomy and Disc Excision for Nerve Compression in Saharanpur",
    "metaDescription": "Laminectomy and disc excision for spinal nerve compression at Charitable Hospital, Saharanpur. Indications, surgical overview, recovery, and risks.",
    "sections": [
      {
        "title": "When surgery may be considered",
        "paragraphs": [
          "The procedures may be discussed for persistent nerve pain, weakness, or spinal compression that has not improved with appropriate conservative treatment. The choice depends on the scan findings, the level and side of compression, neurological examination, and the patient's symptoms."
        ]
      },
      {
        "title": "What happens in surgery",
        "paragraphs": [
          "The surgeon reaches the spine through an incision, removes the bone or disc tissue creating pressure, and preserves as much normal anatomy as possible. Depending on the condition, decompression may be combined with other spinal procedures."
        ]
      },
      {
        "title": "Recovery and complications",
        "paragraphs": [
          "Recovery depends on the patient's condition and the extent of surgery. Temporary wound pain and restricted activity are possible. Physiotherapy and activity guidance may help. Risks include bleeding, infection, nerve injury, dural leak, recurrence, persistent symptoms, and spinal instability.",
          "At Saharanpur Charitable Hospital And Research Institute, spine symptoms should be evaluated by the appropriate orthopaedic or neurosurgical service. Dr. Saamarthya Gupta is an orthopaedic specialist, and referral or a specialist-led plan may be required for the exact procedure."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does surgery remove the whole disc?",
        "answer": "Usually no. Disc excision removes the part pressing on the nerve while preserving the unaffected disc."
      },
      {
        "question": "Can leg weakness or numbness improve?",
        "answer": "Improvement depends on nerve damage, pressure duration, and surgical findings. New or severe weakness is a reason for urgent assessment."
      }
    ]
  },
  {
    "slug": "femoral-neck-multiple-pinning",
    "heading": "Multiple Screw or Pin Fixation for Femoral Neck Fractures",
    "shortDescription": "Multiple pinning uses several pins or screws to stabilise a fracture in the neck of the femur. The implants keep the separated portions of the hip bone aligned so the fracture can heal.",
    "originalName": "Multiple pinning, neck of femur",
    "title": "Screw & Pin Fixation for Femoral Neck Fractures in Saharanpur",
    "metaDescription": "Multiple pin or screw fixation for femoral neck hip fractures at Charitable Hospital, Saharanpur. Indications, procedure, weight-bearing, and follow-up.",
    "sections": [
      {
        "title": "When this option is considered",
        "paragraphs": [
          "It may suit selected femoral neck fractures in which the bone fragments can be reduced and the blood supply is expected to support healing. The fracture pattern, patient age, displacement, and bone quality affect the choice between fixation and replacement."
        ]
      },
      {
        "title": "How it is performed",
        "paragraphs": [
          "After closed or open reduction, the surgeon places guidewires and then pins or screws across the fracture. Position is checked with X-ray or imaging. The implants hold the alignment but do not make the bone heal immediately."
        ]
      },
      {
        "title": "Recovery and follow-up",
        "paragraphs": [
          "Weight-bearing and rehabilitation are prescribed according to stability and surgical findings. Risks include implant failure, loss of alignment, nonunion, infection, or avascular necrosis of the femoral head. Hip replacement may be needed if fixation fails or the blood supply is compromised.",
          "Patients with hip fractures in Saharanpur can receive orthopaedic assessment and trauma care at Saharanpur Charitable Hospital And Research Institute. Dr. Saamarthya Gupta specialises in orthopaedics and joint replacement and evaluates the most appropriate fixation or replacement option."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Are the screws removed later?",
        "answer": "Only some patients need implant removal. It depends on symptoms, position, fracture union, and the treating team's assessment."
      },
      {
        "question": "How soon can walking resume?",
        "answer": "Walking is planned from imaging and fixation stability. It may require crutches and protected weight-bearing."
      }
    ]
  },
  {
    "slug": "femoral-neck-nail-plate-fixation",
    "heading": "Nail and Plate Fixation for Femoral Neck Fractures",
    "shortDescription": "Nail-plate fixation stabilises a fracture at the neck of the femur using a nail or screw in the femoral head connected to a side plate. The implant maintains alignment while the bone heals.",
    "originalName": "Nail plate fixation, neck of femur",
    "title": "Nail and Plate Fixation for Femoral Neck Fractures in Saharanpur",
    "metaDescription": "Nail and plate fixation for femoral neck fractures at Charitable Hospital, Saharanpur. Implant selection, surgical overview, rehabilitation, and risks.",
    "sections": [
      {
        "title": "How the method is selected",
        "paragraphs": [
          "The surgeon evaluates displacement, fracture shape, bone quality, age, and walking ability. The nail and plate are designed to control the fracture in one plane and may differ from the implant selected for other hip-fracture patterns."
        ]
      },
      {
        "title": "Procedure and aftercare",
        "paragraphs": [
          "The fracture is reduced and the implant is positioned under imaging guidance. Wounds are closed and rehabilitation begins according to stability. Weight-bearing, exercises, and follow-up X-rays are planned for the individual fracture."
        ]
      },
      {
        "title": "Risks and outcomes",
        "paragraphs": [
          "Possible complications include bleeding, infection, implant cut-out or loosening, loss of reduction, nonunion, metal irritation, and avascular necrosis. Persistent pain or a change in walking should be reviewed rather than managed with rest alone.",
          "Saharanpur Charitable Hospital And Research Institute provides orthopaedic fracture evaluation and follow-up in Saharanpur. Dr. Saamarthya Gupta can assess whether fixation or hip replacement is more appropriate for the patient's specific fracture."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does the implant remain permanently?",
        "answer": "It may remain if it is stable and symptom-free. Removal is considered only for a clear indication."
      },
      {
        "question": "Will the hardware interfere with future treatment?",
        "answer": "The implant choice is recorded and should be available for future orthopaedic review."
      }
    ]
  },
  {
    "slug": "finger-toe-fracture-fixation",
    "heading": "Open Surgery and Fixation for Finger or Toe Fractures",
    "shortDescription": "Open reduction and fixation places a broken finger or toe bone back in position through a surgical incision and holds it with a wire, screw, or small plate. It is considered when splinting alone cannot maintain alignment.",
    "originalName": "Open reduction and fixation, fingers or toes",
    "title": "Open Surgery and Fixation for Finger or Toe Fractures in Saharanpur",
    "metaDescription": "Open reduction and fixation for displaced finger or toe fractures at Charitable Hospital, Saharanpur. When surgery is needed, recovery, and risks.",
    "sections": [
      {
        "title": "When it may be needed",
        "paragraphs": [
          "Indications include displaced or unstable fractures, joint involvement, open fractures, or breaks that have lost position. X-rays determine whether the bone and joint surfaces are aligned."
        ]
      },
      {
        "title": "What the operation involves",
        "paragraphs": [
          "The surgeon exposes the fracture, cleans and aligns the bone, and uses the smallest suitable implant or wire. Wounds are closed and a splint or cast protects the repair. Closure of a finger or toe is not always the same as permanent hardware removal; this is decided by healing and symptoms."
        ]
      },
      {
        "title": "Recovery and risks",
        "paragraphs": [
          "Swelling and stiffness are common. Movement of adjacent joints may be guided by the treating team. Risks include infection, nerve injury, stiffness, loss of alignment, implant prominence, and incomplete union.",
          "Dr. Saamarthya Gupta may assess traumatic hand or foot injuries at Saharanpur Charitable Hospital And Research Institute. Procedure planning is based on the fracture and joint involvement rather than the simple presence of a small fracture."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can a displaced finger fracture heal without surgery?",
        "answer": "Some can heal with splinting. Surgery is considered when closed treatment cannot maintain alignment or when joint surfaces are involved."
      },
      {
        "question": "Will movement return fully?",
        "answer": "The result depends on injury severity, joint involvement, stiffness, and rehabilitation. Early guidance helps preserve function."
      }
    ]
  },
  {
    "slug": "long-bone-orif",
    "heading": "Open Reduction and Internal Fixation for Long Bone Fractures",
    "shortDescription": "Open reduction and internal fixation (ORIF) aligns a long-bone fracture and holds it with a plate, intramedullary nail, screws, or another suitable implant. It is used when closed reduction or a cast cannot maintain the required alignment.",
    "originalName": "Open reduction and fixation, long bones",
    "title": "ORIF Surgery for Long Bone Fractures in Saharanpur",
    "metaDescription": "Open reduction and internal fixation (ORIF) for femur, tibia, and humerus fractures at Charitable Hospital, Saharanpur. Procedure, healing, and risks.",
    "sections": [
      {
        "title": "Which fractures may need ORIF",
        "paragraphs": [
          "The femur, tibia, humerus, and other long bones may be affected by trauma or high-impact injury. The orthopaedic team evaluates displacement, fracture type, open wounds, blood supply, and associated injuries before choosing fixation."
        ]
      },
      {
        "title": "How it works",
        "paragraphs": [
          "The surgeon restores bone alignment and provides internal stability so the fracture can heal. A plate or nail may span the break, and screws or locking screws secure it. X-rays confirm the final position."
        ]
      },
      {
        "title": "Recovery and risks",
        "paragraphs": [
          "Weight-bearing, wound care, pain control, and physiotherapy are individualised. Healing can take time and may be slower with infection, diabetes, smoking, poor nutrition, or severe injury. Risks include infection, bleeding, nerve or blood-vessel injury, implant failure, stiffness, nonunion, and compartment syndrome.",
          "Saharanpur Charitable Hospital And Research Institute provides orthopaedic evaluation for complex trauma. Dr. Saamarthya Gupta specialises in orthopaedics and fracture care, while the exact implant and operation depend on the fracture pattern and overall patient condition."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Why not use a cast?",
        "answer": "A cast may not control a displaced or unstable long-bone fracture. Internal fixation can maintain alignment and allow earlier controlled movement."
      },
      {
        "question": "Is metal always removed?",
        "answer": "No. Hardware remains unless it causes symptoms or there is a specific clinical reason for removal."
      }
    ]
  },
  {
    "slug": "partial-hip-replacement",
    "heading": "Partial Hip Replacement for Femoral Neck Fracture",
    "shortDescription": "A partial hip replacement replaces the femoral head, or ball, while leaving the patient's natural hip socket in place. It is used most often for selected fractures of the femoral neck, especially when the socket cartilage is healthy.",
    "originalName": "Partial hip replacement",
    "title": "Partial Hip Replacement Surgery for Hip Fracture – Saharanpur",
    "metaDescription": "Partial hip replacement (hemiarthroplasty) for femoral neck fractures at Charitable Hospital, Saharanpur. Indications, operation, recovery, and risks.",
    "relatedProcedureSlugs": [
      "total-hip-replacement",
      "femoral-neck-nail-plate-fixation",
      "femoral-neck-multiple-pinning"
    ],
    "parentConditionSlug": "hip-shoulder-pain",
    "parentConditionLabel": "Hip & Shoulder Joint Pain",
    "sections": [
      {
        "title": "Why partial replacement may be chosen",
        "paragraphs": [
          "The decision depends on fracture type, age, mobility, bone quality, health, and the likelihood that fixation will heal. Partial replacement may avoid keeping a severely damaged femoral head if fixation or repair is unlikely to succeed."
        ]
      },
      {
        "title": "The operation",
        "paragraphs": [
          "The damaged femoral head is removed and replaced with an artificial prosthesis. The natural socket and surrounding muscles are preserved. Intraoperative X-ray or other checks confirm limb position and implant alignment."
        ]
      },
      {
        "title": "Recovery and possible complications",
        "paragraphs": [
          "Recovery includes pain control, wound care, physiotherapy, and protected weight-bearing as advised. Risks include infection, dislocation, implant loosening, leg-length difference, bleeding, blood clots, and persistent pain.",
          "Orthopaedic and joint replacement assessment is available at Saharanpur Charitable Hospital And Research Institute with Dr. Saamarthya Gupta (morning OPD 11:00 AM–2:00 PM) and Dr. Himanshu Verma (evening OPD 5:00 PM–7:00 PM), Monday to Saturday (closed Sunday). Emergency fracture evaluation and surgical services are available 24/7, with in-house digital X-ray and pathology (most reports issued the same day). Eligible patients may avail Ayushman Bharat PM-JAY coverage, and every admitted patient receives three meals a day at no charge."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is partial replacement different from total hip replacement?",
        "answer": "Partial replacement replaces only the ball side. Total replacement also resurfaces or replaces the socket."
      },
      {
        "question": "When is it preferable to fixation?",
        "answer": "The choice depends on fracture displacement, patient factors, bone quality, and the surgeon's judgment. Imaging and clinical assessment guide the decision."
      }
    ]
  },
  {
    "slug": "removal-nails-wires-screws",
    "heading": "Removal of Orthopaedic Nails, Wires, and Screws",
    "shortDescription": "Removal of nails, wires, or screws takes out metal implants that were used to stabilise a healed fracture. The procedure is not automatic; it is considered only when the benefit outweighs the risk.",
    "originalName": "Removal of nails, wires and screws",
    "title": "Removal of Orthopaedic Nails, Wires, and Screws in Saharanpur",
    "metaDescription": "Surgical removal of orthopaedic nails, wires, and screws after fracture healing at Charitable Hospital, Saharanpur. When removal is advised and risks.",
    "sections": [
      {
        "title": "Why removal may be recommended",
        "paragraphs": [
          "Reasons include healed union with a painful or prominent implant, infection, loosening, irritation, or a condition that requires the implant to be changed. Some implants are removed when the bone is strong and removing them will not weaken the repair."
        ]
      },
      {
        "title": "How it is planned",
        "paragraphs": [
          "The surgeon reviews X-rays and the previous operation plan. The original incision may be reopened, or a small separate approach may be used. The limb is protected after removal until the wound and bone tolerate normal activity."
        ]
      },
      {
        "title": "Risks and aftercare",
        "paragraphs": [
          "All surgical removal carries infection, bleeding, nerve or blood-vessel injury, refracture, and wound-healing risks. A healed fracture can still require protection during recovery. The metal may remain in the body without symptoms and is not always removed.",
          "Patients can discuss implant removal with Dr. Saamarthya Gupta at Saharanpur Charitable Hospital And Research Institute. The decision should follow imaging and a review of the original fracture treatment."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can metal cause a problem years later?",
        "answer": "An implant may remain quiet for years or become painful or infected. New symptoms should be evaluated rather than assumed to be harmless."
      },
      {
        "question": "Is removal a short procedure?",
        "answer": "Some removals are straightforward, while buried or difficult implants may require a longer operation. The original implant and bone healing determine the approach."
      }
    ]
  },
  {
    "slug": "removal-orthopaedic-plates",
    "heading": "Plate Removal After Fracture Healing",
    "shortDescription": "Plate removal takes out a metal plate and its screws after a bone fracture has healed or when the hardware is causing a problem. The operation is selective rather than routine.",
    "originalName": "Removal of plates",
    "title": "Plate Removal After Fracture Healing in Saharanpur",
    "metaDescription": "Orthopaedic plate removal after fracture union at Charitable Hospital, Saharanpur. Indications, procedure overview, post-op protection, and risks.",
    "sections": [
      {
        "title": "When removal is considered",
        "paragraphs": [
          "Possible reasons include plate pain, prominence beneath the skin, wound or implant infection, loosening, or a specialist's need to revise the hardware. If the plate causes no symptoms and removal carries no clear benefit, it may be left in place."
        ]
      },
      {
        "title": "Procedure and recovery",
        "paragraphs": [
          "The surgeon uses the prior surgical site when practical, removes each screw, and takes out the plate. X-rays confirm that the bone is healed sufficiently. Stitches and dressings protect the wound, and the limb may require temporary activity restrictions."
        ]
      },
      {
        "title": "Potential complications",
        "paragraphs": [
          "The operation can cause infection, bleeding, nerve injury, refracture, hardware breakage, residual pain, or recurrence of symptoms. It should be undertaken with informed consent and a clear purpose.",
          "Orthopaedic consultation is available at Saharanpur Charitable Hospital And Research Institute, led by specialists including Dr. Saamarthya Gupta. The decision to remove a plate depends on the bone, the implant, symptoms, and imaging."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does every healed fracture need plate removal?",
        "answer": "No. Hardware removal is only recommended when medically necessary or when a clear personal benefit is expected."
      },
      {
        "question": "Can the bone break after plate removal?",
        "answer": "Yes, especially before it fully adapts. Activity restrictions and follow-up reduce this risk."
      }
    ]
  },
  {
    "slug": "skeletal-traction",
    "heading": "Skeletal Traction for Fracture Alignment",
    "shortDescription": "Skeletal traction applies a steady pulling force through a pin placed in the bone. It maintains alignment in selected fractures and may prepare a patient for surgery or serve as treatment for a limited period.",
    "originalName": "Skeletal traction",
    "title": "Skeletal Traction for Fracture Alignment in Saharanpur",
    "metaDescription": "Skeletal traction for fracture alignment and stabilisation at Charitable Hospital, Saharanpur. Application, monitoring, pin-site care, and risks.",
    "sections": [
      {
        "title": "How it is applied",
        "paragraphs": [
          "A sterile pin is inserted into a suitable bone, and weights or a traction frame apply measured force. The pin position, skin, neurovascular status, limb alignment, and pain are checked frequently."
        ]
      },
      {
        "title": "Why it may be used",
        "paragraphs": [
          "It can reduce deformity or muscle spasm and hold fragments while definitive surgery or medical stability is planned. It is not appropriate for every fracture and is used only under a monitored orthopaedic plan."
        ]
      },
      {
        "title": "Risks and monitoring",
        "paragraphs": [
          "The pin site can become infected or sore. Traction can affect skin, nerves, joints, circulation, or the position of the fracture. Regular nursing checks and X-rays help keep the treatment safe.",
          "Saharanpur Charitable Hospital And Research Institute has trauma care and orthopaedic services for patients who need fracture stabilization. The decision to use skeletal traction is made after assessment and is reviewed if the injury changes or surgery becomes possible."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is skeletal traction painful?",
        "answer": "Pressure and pin-site discomfort can occur. Pain control and frequent monitoring are part of treatment."
      },
      {
        "question": "Can the weights be removed?",
        "answer": "No, not without the treating team. Changes can lose alignment and must be supervised."
      }
    ]
  },
  {
    "slug": "skin-traction",
    "heading": "Skin Traction for Temporary Limb Alignment",
    "shortDescription": "Skin traction uses adhesive strapping or a bandage on the skin to pull gently on a limb. It does not involve a pin through the bone and is used for temporary comfort or alignment in selected injuries.",
    "originalName": "Skin traction",
    "title": "Skin Traction for Temporary Limb Alignment in Saharanpur",
    "metaDescription": "Skin traction for temporary hip or femur alignment at Charitable Hospital, Saharanpur. Application, clinical monitoring, and limitations.",
    "sections": [
      {
        "title": "Where it may help",
        "paragraphs": [
          "It may be used around the hip or femur when a short period of external pull is appropriate. It is generally limited by skin condition, circulation, expected force, and the fracture pattern."
        ]
      },
      {
        "title": "Application and monitoring",
        "paragraphs": [
          "The skin is prepared and padding is applied before bandages or adhesive traction is attached. The weight and limb position are set by the orthopaedic team. Skin colour, warmth, sensation, pressure areas, and circulation require routine checks."
        ]
      },
      {
        "title": "Limitations",
        "paragraphs": [
          "Skin traction cannot provide the same force as skeletal traction and may be unsuitable for fragile skin or certain fractures. It may cause blisters or pressure injury. It is a temporary measure unless otherwise confirmed by the surgeon.",
          "At Saharanpur Charitable Hospital And Research Institute, patients with hip or femur injuries receive orthopaedic assessment before a traction method is chosen."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is it the same as pulling the leg with a bandage at home?",
        "answer": "No. Clinical skin traction uses a prescribed weight and alignment plan. Homemade traction can worsen an injury."
      },
      {
        "question": "How long is it used?",
        "answer": "The duration depends on the injury and the timing of definitive treatment. It should be used only under review."
      }
    ]
  },
  {
    "slug": "knee-ankle-strapping",
    "heading": "Knee and Ankle Strapping for Ligament Sprains",
    "shortDescription": "Strapping supports a strained or sprained knee or ankle using tape or a firm bandage. It limits painful movement while pain, swelling, and ligament healing settle.",
    "originalName": "Strapping of knee or ankle",
    "title": "Knee and Ankle Strapping for Ligament Sprains in Saharanpur",
    "metaDescription": "Knee and ankle strapping for ligament sprains at Charitable Hospital, Saharanpur. When strapping helps, application, skin checks, and follow-up.",
    "sections": [
      {
        "title": "When strapping helps",
        "paragraphs": [
          "It may be appropriate for selected ligament sprains and temporary support during activity. The injured limb should first be assessed for a fracture, tendon injury, dislocation, or unstable joint because strapping does not treat those conditions."
        ]
      },
      {
        "title": "How it is applied",
        "paragraphs": [
          "The skin is protected and the joint is placed in a functional position. Tape or bandage is layered to control the direction of movement that causes pain. It should feel supportive, not painfully tight."
        ]
      },
      {
        "title": "Aftercare",
        "paragraphs": [
          "The skin should be checked for itching, blistering, or pressure marks. Ice, elevation, activity modification, and rehabilitation may be included in the plan, but they do not replace examination when severe swelling or inability to bear weight is present.",
          "Dr. Saamarthya Gupta and the orthopaedic team at Saharanpur Charitable Hospital And Research Institute can evaluate knee or ankle injuries in Saharanpur and distinguish a simple sprain from a fracture or more significant ligament injury."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can strapping return a joint to normal immediately?",
        "answer": "No. It provides external support while the tissue heals and the patient restores motion and strength."
      },
      {
        "question": "When should it be removed?",
        "answer": "Follow the clinician's instructions. Increasing pain, swelling, numbness, or skin changes mean it should be reviewed promptly."
      }
    ]
  },
  {
    "slug": "tendon-repair-lengthening",
    "heading": "Tendon Repair or Lengthening for Injury and Tightness",
    "shortDescription": "Tendon lengthening or suturing treats a tendon that is cut or too tight to allow normal movement. A damaged tendon is repaired, while a tight tendon may be released or lengthened to improve position and function.",
    "originalName": "Tendon lengthening or suture",
    "title": "Tendon Repair or Lengthening for Injury and Tightness in Saharanpur",
    "metaDescription": "Tendon repair or lengthening surgery for tendon injuries and tightness at Charitable Hospital, Saharanpur. Indications, splinting, physiotherapy, and risks.",
    "sections": [
      {
        "title": "What may indicate surgery",
        "paragraphs": [
          "Loss of active movement after a cut tendon, a tendon injury with weakness, or a fixed joint position caused by significant tendon tightness may need specialist evaluation. Imaging and clinical tests help determine the tendon involved and the extent of injury."
        ]
      },
      {
        "title": "How surgery is performed",
        "paragraphs": [
          "A cut tendon is exposed and stitched in a position that protects the repair. A tight tendon may be partially divided or lengthened, or another surgical technique may be selected according to the condition. The wound is closed and protected."
        ]
      },
      {
        "title": "Recovery and risks",
        "paragraphs": [
          "A splint or cast is commonly used to keep the tendon safe during healing. Physiotherapy may guide motion once protection is no longer needed. Risks include wound infection, tendon re-rupture, stiffness, loss of motion or strength, scar pain, and nerve injury.",
          "Orthopaedic assessment for tendon injury is available at Saharanpur Charitable Hospital And Research Institute. Dr. Saamarthya Gupta evaluates musculoskeletal problems and refers or coordinates care according to the tendon and extent of injury."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can a tendon heal without surgery?",
        "answer": "Some partial or non-surgical cases may heal with splinting and rehabilitation, but a complete tendon injury may require surgery. The decision depends on the tendon, strength, and delay in treatment."
      },
      {
        "question": "What helps prevent stiffness?",
        "answer": "Controlled motion and rehabilitation under the surgeon's plan are important. Moving too early or too late can both affect function."
      }
    ]
  },
  {
    "slug": "tension-band-wiring",
    "heading": "Tension Band Wiring for Patella and Olecranon Fractures",
    "shortDescription": "Tension band wiring stabilises fractures that are pulled apart by a tendon or ligament, commonly in the kneecap or the tip of the elbow. Wires convert the pull into compression across the fracture.",
    "originalName": "Tension band wiring",
    "title": "Tension Band Wiring for Patella and Olecranon Fractures in Saharanpur",
    "metaDescription": "Tension band wiring for displaced patella and olecranon fractures at Charitable Hospital, Saharanpur. How it works, aftercare, and potential risks.",
    "sections": [
      {
        "title": "How it works",
        "paragraphs": [
          "The displaced fragments are realigned and positioned with wires and a tensioned band. X-rays confirm the reduction and implant placement. The procedure aims to hold the fracture while the joint continues to move as healing progresses."
        ]
      },
      {
        "title": "When it may be used",
        "paragraphs": [
          "It is considered when the fracture is displaced and can be fixed while the tendon or ligament pull is strong enough to keep the fragments apart. Not every patella or olecranon fracture is suitable for this technique."
        ]
      },
      {
        "title": "Aftercare and risks",
        "paragraphs": [
          "Protected movement or a splint may be prescribed. Wire prominence, skin irritation, infection, nerve injury, loss of fixation, stiffness, and implant migration are possible complications. Repeated or sharp pain may indicate hardware problems and should be reviewed.",
          "Dr. Saamarthya Gupta provides orthopaedic trauma assessment at Saharanpur Charitable Hospital And Research Institute. The final treatment depends on fracture displacement and the ability to straighten the joint."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I bend the knee or elbow after surgery?",
        "answer": "Movement is allowed only within the prescribed range. The plan protects healing while preventing stiffness."
      },
      {
        "question": "Are the wires always removed?",
        "answer": "No. Removal is considered if symptoms persist or the hardware causes irritation after healing."
      }
    ]
  },
  {
    "slug": "total-hip-replacement",
    "heading": "Total Hip Replacement Surgery in Saharanpur",
    "shortDescription": "Total hip replacement surgery resurfaces or replaces the femoral head (ball) and the acetabular socket with artificial parts. It is considered for advanced hip osteoarthritis, avascular necrosis (AVN), or selected fractures when pain and stiffness limit walking despite appropriate conservative or fracture treatment.",
    "originalName": "Total hip replacement",
    "title": "Hip Replacement Surgery in Saharanpur – Total Hip Replacement",
    "metaDescription": "Total hip replacement surgery at Saharanpur Charitable Hospital for hip arthritis, AVN & selected fractures. In-house X-ray, PM-JAY & OPD details.",
    "relatedProcedureSlugs": [
      "partial-hip-replacement",
      "femoral-neck-nail-plate-fixation",
      "femoral-neck-multiple-pinning"
    ],
    "parentConditionSlug": "hip-shoulder-pain",
    "parentConditionLabel": "Hip & Shoulder Joint Pain",
    "sections": [
      {
        "title": "Who may benefit",
        "paragraphs": [
          "Candidates usually have significant hip damage from osteoarthritis, avascular necrosis (AVN) of the femoral head, inflammatory arthritis, or selected fractures, with limited motion and symptoms affecting daily life. The orthopaedic team considers age, bone quality, hip anatomy, medical fitness, and previous treatments before recommending surgery. Total hip replacement replaces both the ball and socket, whereas partial hip replacement replaces only the ball when the socket cartilage is healthy."
        ]
      },
      {
        "title": "How the procedure is performed",
        "paragraphs": [
          "The damaged cartilage and bone are prepared. An acetabular cup and femoral stem or head are placed to restore joint movement. Pathology, digital X-ray, ECG, and ultrasound are available in-house (most reports issued the same day), and pre-surgical diabetes and blood pressure checks are coordinated with General Medicine. The hospital and surgeon plan the implant, anaesthesia, wound care, and rehabilitation for the individual patient."
        ]
      },
      {
        "title": "Recovery, risks and hospital details",
        "paragraphs": [
          "Walking and physiotherapy are started according to the surgical plan. Possible complications include infection, blood clots, dislocation, leg-length difference, bleeding, implant loosening, nerve injury, or persistent pain. Preparation and follow-up help reduce, but cannot remove, these risks.",
          "Both Dr. Saamarthya Gupta (MBBS, MS Orthopaedics, FIJR; morning OPD 11:00 AM–2:00 PM) and Dr. Himanshu Verma (MBBS, MS Orthopaedics; evening OPD 5:00 PM–7:00 PM) consult Monday to Saturday (closed Sunday) at Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, opposite District Jail, Beribagh, Saharanpur. Joint replacement is covered under Ayushman Bharat PM-JAY for eligible patients, and every admitted patient receives three meals a day at no charge."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does hip replacement remove all pain?",
        "answer": "It aims to reduce pain and improve function, but outcomes vary. Hip stiffness or pain from another source may remain."
      },
      {
        "question": "How long is recovery?",
        "answer": "Walking support and return to routine activities progress at different rates. The surgical team provides an individualised timeline rather than a fixed promise."
      },
      {
        "question": "When is hip replacement surgery evaluated for avascular necrosis (AVN) or arthritis?",
        "answer": "Evaluation may be considered when hip osteoarthritis, avascular necrosis (AVN), or joint damage causes ongoing groin or hip pain, stiffness, and walking limitation despite non-surgical care. Clinical examination and X-ray findings determine suitability."
      },
      {
        "question": "What is the difference between total hip replacement and partial hip replacement?",
        "answer": "Total hip replacement replaces both the femoral head (ball) and the acetabular socket. Partial hip replacement (hemiarthroplasty) replaces only the ball and is mainly considered for selected femoral neck fractures when the socket is healthy."
      },
      {
        "question": "Is hip replacement covered under Ayushman Bharat PM-JAY, and what are the OPD details?",
        "answer": "Joint replacement is covered under Ayushman Bharat PM-JAY for eligible patients, subject to scheme rules. Orthopaedics OPD runs Monday to Saturday (closed Sunday), ₹100 first visit and ₹50 follow-up within 7 days; emergency and surgical services are available 24/7."
      }
    ]
  },
  {
    "slug": "total-knee-replacement",
    "heading": "Total Knee Replacement Surgery in Saharanpur",
    "shortDescription": "A total knee replacement resurfaces the worn ends of the thigh bone and shin bone and is completed with a metal-and-polyethylene joint surface. It is considered when knee arthritis causes significant pain or disability after conservative care has not provided enough relief.",
    "originalName": "Total knee replacement",
    "title": "Knee Replacement Surgery in Saharanpur – Assessment & Cost",
    "metaDescription": "Total knee replacement surgery at Saharanpur Charitable Hospital. Assessment, starting cost ₹1 lakh, PM-JAY eligibility & in-house diagnostics.",
    "relatedProcedureSlugs": [
      "partial-knee-replacement",
      "joint-aspiration-injection",
      "diagnostic-arthroscopy"
    ],
    "parentConditionSlug": "knee-pain-arthritis",
    "parentConditionLabel": "Knee Pain & Osteoarthritis",
    "sections": [
      {
        "title": "When surgery may be discussed",
        "paragraphs": [
          "Persistent walking pain, night pain, stiffness, deformity, and inability to perform routine activities may prompt evaluation. X-rays and examination confirm the degree of cartilage loss and whether total or partial knee replacement is suitable."
        ]
      },
      {
        "title": "The surgical plan",
        "paragraphs": [
          "The damaged joint surfaces are removed and measured implants are placed. Ligament balance and alignment are checked. Pathology, digital X-ray, ECG, and ultrasound are available in-house (most reports issued the same day), and pre-surgical diabetes and blood pressure checks are coordinated with General Medicine. The procedure is tailored to anatomy and bone condition; it is not one identical operation for every patient."
        ]
      },
      {
        "title": "Rehabilitation and risks",
        "paragraphs": [
          "Pain control, mobilisation, physiotherapy, and wound monitoring begin after surgery. Risks include infection, blood clots, stiffness, bleeding, implant loosening or wear, nerve injury, and continued pain. Improvement depends on overall health and adherence to rehabilitation.",
          "Orthopaedic assessment for knee replacement is available Monday to Saturday (closed Sunday) with Dr. Saamarthya Gupta (MBBS, MS Orthopaedics, FIJR; morning OPD 11:00 AM–2:00 PM) and Dr. Himanshu Verma (MBBS, MS Orthopaedics; evening OPD 5:00 PM–7:00 PM) at Saharanpur Charitable Hospital And Research Institute. Hospital, emergency, and surgical services are available 24/7, and every admitted patient receives three meals a day at no charge."
        ]
      },
      {
        "title": "Starting Price for Total Knee Replacement in Saharanpur Charitable Hospital",
        "paragraphs": [
          "The starting price for total knee replacement at Saharanpur Charitable Hospital is ₹1 lakh. The final cost varies with clinical needs, the treatment plan, and the equipment or implant selected, including Indian-made or imported options. Joint replacement is also covered under Ayushman Bharat PM-JAY for eligible patients."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can physiotherapy replace knee replacement?",
        "answer": "Exercise and medicines can improve function and symptoms in many people. They cannot restore severely destroyed joint surfaces, and replacement is considered only when the clinical picture supports it."
      },
      {
        "question": "Is a new knee expected to feel completely normal?",
        "answer": "The goal is pain relief and better movement, not perfection. The treated knee may feel different from the natural joint."
      },
      {
        "question": "What is the difference between total knee replacement and partial knee replacement?",
        "answer": "Total knee replacement resurfaces all compartments of the knee joint, while partial knee replacement resurfaces only one worn compartment when the main ligaments are intact. Examination and weight-bearing X-rays determine suitability."
      },
      {
        "question": "Is total knee replacement covered under Ayushman Bharat PM-JAY?",
        "answer": "Joint replacement is covered under Ayushman Bharat PM-JAY for eligible patients, subject to scheme eligibility and applicable rules. Bring your Ayushman card and a photo identity document during consultation."
      },
      {
        "question": "What is the starting cost of total knee replacement and the OPD consultation fee?",
        "answer": "The starting price for total knee replacement at Saharanpur Charitable Hospital is ₹1 lakh, with final cost depending on clinical needs and implant selection (Indian-made or imported). Orthopaedics OPD fee is ₹100 first visit and ₹50 follow-up within 7 days (Monday to Saturday; closed Sunday)."
      }
    ]
  },
  {
    "slug": "total-shoulder-replacement",
    "heading": "Shoulder Replacement for Severe Shoulder Arthritis",
    "shortDescription": "Total shoulder replacement replaces the damaged ball and socket surfaces with artificial components. It may be considered for advanced shoulder arthritis or selected severe joint conditions when pain and movement remain limited despite non-surgical care.",
    "originalName": "Total shoulder replacement",
    "title": "Shoulder Replacement for Severe Shoulder Arthritis in Saharanpur",
    "metaDescription": "Total shoulder replacement for severe shoulder arthritis at Charitable Hospital, Saharanpur. Assessment, implant options, sling care, and physiotherapy.",
    "sections": [
      {
        "title": "How suitability is assessed",
        "paragraphs": [
          "The orthopaedic team reviews pain, range of motion, X-rays or CT scans, rotator cuff function, bone quality, and prior treatment. The exact implant depends on joint anatomy and the ability of surrounding tendons to support the shoulder."
        ]
      },
      {
        "title": "What replacement involves",
        "paragraphs": [
          "The damaged humeral head and glenoid socket are prepared and fitted with prosthetic components. In some cases an anatomic or reverse design is chosen according to the rotator cuff and diagnosis."
        ]
      },
      {
        "title": "After surgery",
        "paragraphs": [
          "Slings protect the shoulder while the wound heals and while tissues recover. Physiotherapy must progress gradually to restore movement and strength. Risks include infection, stiffness, dislocation or instability, nerve or blood-vessel injury, implant loosening, and incomplete pain relief.",
          "Saharanpur Charitable Hospital And Research Institute offers orthopaedic evaluation in Saharanpur. Dr. Saamarthya Gupta is an orthopaedic and joint replacement specialist; the need for shoulder replacement and the implant type should be confirmed by clinical and imaging assessment."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does shoulder replacement restore full range of motion?",
        "answer": "Many patients gain useful comfort and movement, but stiffness or tendon damage can limit the final result."
      },
      {
        "question": "Can physiotherapy alone treat advanced arthritis?",
        "answer": "Physiotherapy may help symptoms and movement, but it cannot replace lost joint surfaces. Surgery is considered only after the expected benefit is discussed."
      }
    ]
  },
  {
    "slug": "partial-knee-replacement",
    "heading": "Partial Knee Replacement for Single-Compartment Knee Arthritis",
    "shortDescription": "Partial (unicompartmental) knee replacement resurfaces only the damaged compartment of the knee while preserving healthy cartilage, bone, and ligaments in the rest of the joint.",
    "originalName": "Partial knee replacement",
    "title": "Partial Knee Replacement Surgery in Saharanpur – Care & Guide",
    "metaDescription": "Partial knee replacement for single-compartment knee osteoarthritis at Charitable Hospital, Saharanpur. Suitability, surgical overview, physiotherapy, and risks.",
    "relatedProcedureSlugs": [
      "total-knee-replacement",
      "joint-aspiration-injection",
      "diagnostic-arthroscopy"
    ],
    "parentConditionSlug": "knee-pain-arthritis",
    "parentConditionLabel": "Knee Pain & Osteoarthritis",
    "sections": [
      {
        "title": "When partial knee replacement may be considered",
        "paragraphs": [
          "Partial knee replacement may be discussed when osteoarthritis is limited to a single compartment of the knee, the main ligaments are intact, and persistent pain continues to restrict daily activities despite appropriate non-surgical care. Clinical examination and weight-bearing X-rays determine whether partial or total knee replacement is more appropriate."
        ]
      },
      {
        "title": "How the procedure is performed",
        "paragraphs": [
          "The surgeon removes damaged cartilage and bone from the affected compartment only and fits measured metal-and-polyethylene components, leaving the unaffected compartments and cruciate ligaments intact."
        ]
      },
      {
        "title": "Recovery and risks",
        "paragraphs": [
          "Rehabilitation includes pain management, guided walking, and physiotherapy. Risks include infection, blood clots, stiffness, persistent pain, implant loosening or wear, and progression of arthritis in other compartments of the knee over time.",
          "Orthopaedic evaluation for knee arthritis and joint replacement is available Monday to Saturday (closed Sunday) at Saharanpur Charitable Hospital And Research Institute with Dr. Saamarthya Gupta (11:00 AM–2:00 PM) and Dr. Himanshu Verma (5:00 PM–7:00 PM). Pathology, digital X-ray, ECG, and ultrasound are available in-house (most reports issued the same day). Eligible patients may avail Ayushman Bharat PM-JAY coverage, and every admitted patient receives three meals a day at no charge."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is partial knee replacement different from total knee replacement?",
        "answer": "Partial knee replacement resurfaces only one worn compartment of the knee, whereas total knee replacement resurfaces all compartments. Suitability depends on X-ray findings, ligament stability, and clinical examination."
      },
      {
        "question": "Is knee replacement covered under Ayushman Bharat PM-JAY at Charitable Hospital?",
        "answer": "Joint replacement is covered under PM-JAY for eligible patients. Bring your Ayushman card and a photo identity document during consultation."
      }
    ]
  },
  {
    "slug": "laparoscopic-gallbladder-removal",
    "heading": "Laparoscopic Gallbladder Removal (Cholecystectomy) in Saharanpur",
    "shortDescription": "Laparoscopic cholecystectomy removes the gallbladder through small abdominal incisions using a camera and surgical instruments. It is the standard surgical option for symptomatic gallstones and gallbladder inflammation.",
    "originalName": "Laparoscopic gallbladder removal",
    "title": "Laparoscopic Gallbladder Removal in Saharanpur",
    "metaDescription": "Laparoscopic gallbladder removal (cholecystectomy) for gallstones at Charitable Hospital General Surgery, Saharanpur. Indications, procedure, recovery, and PM-JAY.",
    "sections": [
      {
        "title": "When gallbladder removal may be advised",
        "paragraphs": [
          "Surgery is generally considered when gallstones cause repeated upper abdominal pain, gallbladder inflammation (cholecystitis), infection, or bile duct complications. Asymptomatic gallstones often only require monitoring unless specific clinical factors apply."
        ]
      },
      {
        "title": "How the procedure is performed",
        "paragraphs": [
          "Under general anaesthesia, the surgeon makes small incisions in the abdomen, inserts a laparoscope (camera) and instruments, carefully separates the gallbladder from the bile duct and blood supply, and removes it. In selected complex or inflamed cases, an open surgical approach may be chosen for safety."
        ]
      },
      {
        "title": "Recovery and risks",
        "paragraphs": [
          "Post-operative care includes pain control, wound monitoring, and gradual return to normal diet and daily activities as advised by the surgeon. Potential risks include bleeding, infection, bile leak, bile duct injury, blood clots, or conversion to open surgery.",
          "Patients in Saharanpur can consult Dr. Ratnakar (MBBS, MS General Surgery) at Saharanpur Charitable Hospital And Research Institute. In-house ultrasound, blood tests, and X-ray are available prior to surgery, and most general surgical procedures are covered under Ayushman Bharat PM-JAY for eligible patients."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I digest food normally without a gallbladder?",
        "answer": "Yes. The liver continues to produce bile, which flows directly into the small intestine. Your surgeon will guide you on diet during recovery."
      },
      {
        "question": "Are pre-surgery ultrasound and blood tests done at the hospital?",
        "answer": "Yes. Blood tests, ultrasound, and X-ray are all available in-house at Saharanpur Charitable Hospital."
      }
    ]
  },
  {
    "slug": "hernia-repair-surgery",
    "heading": "Open and Laparoscopic Hernia Repair in Saharanpur",
    "shortDescription": "Hernia repair surgery returns protruding tissue to its normal position and reinforces the weakened area of the abdominal wall, often using a surgical mesh. Both open and laparoscopic approaches are performed depending on clinical assessment.",
    "originalName": "Hernia repair, open and laparoscopic",
    "title": "Open and Laparoscopic Hernia Repair in Saharanpur",
    "metaDescription": "Hernia surgery recovery time and mesh repair at Saharanpur Charitable Hospital. Dr. Ratnakar explains stitch removal, lifting care and returning to work.",
    "sections": [
      {
        "title": "When hernia repair is recommended",
        "paragraphs": [
          "Inguinal, umbilical, and incisional hernias do not close on their own. Planned surgical repair may be advised to relieve discomfort and reduce the risk of bowel obstruction or strangulation. A hernia that becomes hard, painful, or cannot be pushed back requires emergency surgical assessment."
        ]
      },
      {
        "title": "Open vs laparoscopic repair",
        "paragraphs": [
          "In open repair, the surgeon accesses the hernia through a single incision over the site, reduces the tissue, and reinforces the wall with stitches or mesh. In laparoscopic repair, small incisions and a camera are used to place mesh behind the defect. The appropriate method depends on hernia type, size, previous surgeries, and overall fitness."
        ]
      },
      {
        "title": "Risks and hospital care",
        "paragraphs": [
          "Patients are advised on wound care, gradual activity progression, and avoiding heavy lifting during healing. Possible risks include wound infection, fluid collection (seroma), bruising, chronic groin or incision pain, mesh-related complications, and hernia recurrence.",
          "Dr. Ratnakar evaluates planned and emergency hernias at Saharanpur Charitable Hospital And Research Institute. Most general surgical procedures are covered under Ayushman Bharat PM-JAY for eligible patients."
        ]
      }
    ],
    "recoveryGuide": {
      "id": "hernia-surgery-recovery-time",
      "insertAfterSectionIndex": 1,
      "heading": "How Long Does It Take to Recover After Hernia Surgery?",
      "intro": [
        "Most patients return to gentle walking within a few days of hernia surgery, have outer stitches checked or removed around 10 to 15 days after the operation, and resume regular routine work within about 1 to 2 months. At Saharanpur Charitable Hospital, Dr. Ratnakar explains that individual recovery time depends on the type and size of the hernia, whether open or laparoscopic repair was used, and how smoothly the wound heals.",
        "Abdominal wall tissues heal gradually around the surgical repair, so recovery progresses in stages. Following your discharge instructions and attending scheduled follow-up reviews helps protect the repair as you return to everyday tasks."
      ],
      "timelineHeading": "Hernia Surgery Recovery Timeline",
      "timeline": [
        {
          "timeframe": "Days 1–7",
          "stage": "Early wound healing and gentle walking",
          "summary": "Mild soreness, tightness, or swelling around the incision is common during the first week. Short, gentle walks around the house are usually encouraged while keeping the dressing clean, dry, and undisturbed."
        },
        {
          "timeframe": "Days 10–15",
          "stage": "Wound check and stitch removal",
          "summary": "Around 10 to 15 days after the operation, Dr. Ratnakar examines the healing wound at follow-up and removes outer stitches (taanke) when ready. Light desk or household activity that involves no strain is discussed at this visit."
        },
        {
          "timeframe": "Weeks 3–4",
          "stage": "Gradual return to light daily tasks",
          "summary": "Surface discomfort usually settles further, allowing more comfortable walking and non-strenuous daily tasks. Deep healing around the surgical site is still underway, so heavy effort, bending with loads, and abdominal straining remain restricted."
        },
        {
          "timeframe": "Months 1–2",
          "stage": "Return to routine work and normal activities",
          "summary": "After about 1 to 2 months, once the surgical site has healed well and Dr. Ratnakar confirms clearance at follow-up, most patients return to their usual routine and full daily work. Patients in physically heavy occupations may be advised a slightly longer build-up."
        }
      ],
      "meshBlock": {
        "heading": "How Surgical Mesh (Jaali) Strengthens the Hernia Repair",
        "paragraphs": [
          "During hernia repair in our General Surgery department at Saharanpur Charitable Hospital, Dr. Ratnakar commonly places a sterile surgical mesh (often called a jaali) across the weakened area of the abdominal wall once the protruding tissue is returned to its normal position.",
          "Over the weeks after surgery, your body's natural tissue grows through and around this mesh. As tissue growth settles, the mesh becomes firmly fixed and forms a strong, supportive reinforcement over the weak spot. This added strength helps reduce the chance of the hernia returning, though long-term durability still depends on smooth healing and following lifting precautions."
        ]
      },
      "avoidBlock": {
        "heading": "What to Avoid While Recovering From Hernia Surgery",
        "intro": "Protecting the healing wound and surgical mesh during the early weeks helps prevent strain on the repair. Until Dr. Ratnakar confirms it is safe at follow-up, avoid:",
        "items": [
          "Lifting heavy items such as water buckets, gas cylinders, luggage, or shop and farm loads",
          "Picking up or carrying a child",
          "Riding a bicycle (cycle chalana) or pushing a two-wheeler",
          "Straining during bowel movements (drink enough water, eat fibre-rich meals, and use any prescribed stool softener if advised)",
          "Vigorous exercise, abdominal workouts, or sudden twisting movements",
          "Returning to heavy manual labour before your surgeon checks the healed repair"
        ]
      },
      "closingNote": "Seek prompt medical review at Saharanpur Charitable Hospital if you notice increasing redness, wound discharge, persistent fever, worsening swelling, or sharp pain during recovery."
    },
    "faqs": [
      {
        "question": "Is surgical mesh always used in hernia repair?",
        "answer": "Mesh is commonly used to strengthen the abdominal wall and lower recurrence risk, though the exact technique depends on the hernia size, location, and patient factors."
      },
      {
        "question": "When is a hernia considered a medical emergency?",
        "answer": "Come directly to the 24-hour casualty department if a hernia bulge becomes sudden, hard, very tender, discoloured, or accompanied by nausea and vomiting."
      },
      {
        "question": "How long does it take to recover fully after hernia surgery?",
        "answer": "Recovery happens in stages and varies from person to person. According to Dr. Ratnakar at Saharanpur Charitable Hospital, outer stitches are usually reviewed and removed around 10 to 15 days after the operation, while returning to regular routine work typically takes about 1 to 2 months depending on the surgical method and individual healing."
      },
      {
        "question": "When are stitches removed after a hernia operation?",
        "answer": "Outer stitches (taanke) that need removal are typically taken out around 10 to 15 days after hernia surgery, once Dr. Ratnakar confirms the wound has closed well. Keep the dressing clean and dry, and attend your scheduled follow-up visit."
      },
      {
        "question": "When can I lift a child, ride a bicycle, or carry heavy items after hernia surgery?",
        "answer": "Avoid lifting heavy weights, picking up a child, or riding a bicycle during the early weeks after surgery because abdominal pressure can strain healing tissues and surgical mesh. Most patients wait about 1 to 2 months and resume strenuous activities only after Dr. Ratnakar clears them at follow-up."
      },
      {
        "question": "How does the surgical mesh (jaali) heal inside the body after hernia repair?",
        "answer": "After a surgical mesh (jaali) is placed over the weakened abdominal wall, the body's own tissue gradually grows through and around it over the following weeks. This fixes the mesh firmly in place to support the abdominal wall and helps reduce the chance of the hernia coming back, provided post-operative precautions are followed."
      }
    ]
  },
  {
    "slug": "appendectomy",
    "heading": "Appendectomy (Appendix Removal Surgery) in Saharanpur",
    "shortDescription": "Appendectomy removes an inflamed or infected appendix to prevent rupture and abdominal infection. It may be performed by laparoscopic or open surgery depending on the clinical presentation.",
    "originalName": "Appendectomy",
    "title": "Appendectomy (Appendix Surgery) in Saharanpur",
    "metaDescription": "Emergency and planned appendectomy (laparoscopic or open) at Charitable Hospital General Surgery, Saharanpur. 24-hour surgical casualty and in-house tests.",
    "sections": [
      {
        "title": "When appendectomy is needed",
        "paragraphs": [
          "Acute appendicitis typically causes pain starting near the navel and shifting to the lower right abdomen, often with fever, nausea, or loss of appetite. Prompt surgical evaluation is important because a ruptured appendix can cause serious intra-abdominal infection."
        ]
      },
      {
        "title": "How the operation is performed",
        "paragraphs": [
          "Under general anaesthesia, the appendix is removed either laparoscopically through small abdominal incisions or through a lower right abdominal incision (open appendectomy). The choice depends on how advanced the inflammation is and the surgeon's assessment."
        ]
      },
      {
        "title": "Aftercare and risks",
        "paragraphs": [
          "Post-operative care includes antibiotics when indicated, pain management, wound care, and gradual return to normal diet and movement. Risks include wound infection, intra-abdominal abscess, bleeding, bowel irritation, and anaesthesia-related risks.",
          "24-hour emergency surgical assessment is available through the casualty department at Saharanpur Charitable Hospital And Research Institute, with planned surgical OPD conducted by Dr. Ratnakar."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What should I do if appendicitis pain starts at night?",
        "answer": "Come directly to the 24-hour casualty department at Jail Chungi, Dehradun Road. Do not self-medicate with painkillers before clinical assessment."
      },
      {
        "question": "Are blood tests and ultrasound available before appendicitis surgery?",
        "answer": "Yes. In-house pathology, ultrasound, and X-ray are available at the hospital."
      }
    ]
  },
  {
    "slug": "proctology-procedures",
    "heading": "Proctology Procedures for Piles, Fissure, and Fistula in Saharanpur",
    "shortDescription": "Proctology procedures evaluate and treat anorectal conditions including piles (haemorrhoids), anal fissures, perianal abscesses, and anal fistula when dietary and medical measures are not sufficient.",
    "originalName": "Proctology procedures",
    "title": "Proctology Procedures (Piles, Fissure & Fistula) in Saharanpur",
    "metaDescription": "Assessment and surgical procedures for piles (haemorrhoids), anal fissure, and fistula at Charitable Hospital General Surgery, Saharanpur.",
    "sections": [
      {
        "title": "When a procedure may be considered",
        "paragraphs": [
          "Early piles and acute anal fissures often respond to a high-fibre diet, adequate hydration, stool softeners, and prescribed topical medication. Procedural or surgical management may be considered for persistent bleeding, prolapsing piles, chronic non-healing fissures, abscesses, or anal fistulas."
        ]
      },
      {
        "title": "Evaluation and surgical options",
        "paragraphs": [
          "A surgeon takes a detailed history and performs a gentle clinical examination to confirm the diagnosis and rule out other causes of rectal bleeding. Depending on the condition and stage, options may include drainage of an abscess, fissure release, fistula surgery, or haemorrhoid procedures."
        ]
      },
      {
        "title": "Recovery and risks",
        "paragraphs": [
          "Aftercare typically includes sitz baths, high-fibre diet, stool softeners, wound hygiene, and follow-up visits. Potential risks include temporary discomfort during bowel movements, bleeding, infection, delayed healing, or recurrence.",
          "Patients can consult Dr. Ratnakar (MBBS, MS General Surgery) during evening OPD (4:00 PM to 6:00 PM) at Saharanpur Charitable Hospital And Research Institute."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Should rectal bleeding always be examined by a doctor?",
        "answer": "Yes. Although piles and fissures are common causes, bleeding during bowel movements should always be assessed by a qualified doctor to confirm the diagnosis."
      },
      {
        "question": "Does every case of piles or fissure require surgery?",
        "answer": "No. Mild or early cases are frequently managed with diet, bowel habit adjustments, and prescribed medicines. Surgery is discussed only when clinically indicated."
      }
    ]
  },
  {
    "slug": "normal-operative-delivery",
    "heading": "Normal Delivery and Operative Delivery (Caesarean Section) in Saharanpur",
    "shortDescription": "Obstetric delivery services cover monitored vaginal (normal) delivery and caesarean section (C-section) when clinically indicated, supported by a labour room, operating theatre, inpatient beds, and paediatric newborn review.",
    "originalName": "Normal and operative delivery",
    "title": "Normal & Operative Delivery (C-Section) in Saharanpur",
    "metaDescription": "Normal delivery and caesarean section (C-section) at Charitable Hospital Gynaecology & Obstetrics, Saharanpur. Labour room, OT, paediatric newborn review & PM-JAY.",
    "sections": [
      {
        "title": "Planning for delivery",
        "paragraphs": [
          "Antenatal check-ups throughout pregnancy help monitor maternal blood pressure, blood sugar, baby growth, and position. Normal vaginal delivery is supported where safe for mother and baby; caesarean section (operative delivery) is advised when medical or obstetric factors make it the safer option."
        ]
      },
      {
        "title": "Hospital facilities and newborn care",
        "paragraphs": [
          "The Gynaecology and Obstetrics department at Saharanpur Charitable Hospital has a labour room, operating theatre, inpatient beds, in-house ultrasound and laboratory, and 24/7 NICU support. Every newborn delivered at the hospital is reviewed by our paediatrician before discharge, with a scheduled day-7 follow-up."
        ]
      },
      {
        "title": "Postnatal recovery and Ayushman Bharat PM-JAY",
        "paragraphs": [
          "Postnatal care includes maternal recovery monitoring, wound care after operative delivery, and breastfeeding/lactation guidance. Delivery is covered under Ayushman Bharat PM-JAY for eligible patients—please register during pregnancy so paperwork is ready.",
          "Dr. Javeria Fatimah (MBBS, DGO) conducts Gynaecology OPD Monday to Saturday from 11:00 AM to 6:00 PM (24/7 emergency available) at Saharanpur Charitable Hospital And Research Institute."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is delivery covered under Ayushman Bharat PM-JAY?",
        "answer": "Delivery is covered under PM-JAY for eligible patients. Please register during pregnancy and bring your Ayushman card and photo identity document so paperwork is ready."
      },
      {
        "question": "Will a paediatrician examine my newborn baby?",
        "answer": "Yes. Our paediatrician reviews every newborn before discharge, and parents are given a day-7 follow-up appointment . "
      }
    ]
  },
  {
    "slug": "obstetric-gynaecological-ultrasound",
    "heading": " Gynaecological Ultrasound in Saharanpur",
    "shortDescription": "In-house ultrasound imaging supports antenatal pregnancy monitoring as well as assessment of pelvic pain, PCOS/PCOD, uterine fibroids, and ovarian cysts.",
    "originalName": "Ultrasound",
    "title": "In-House Ultrasound (PCPNDT Registered) in Saharanpur",
    "metaDescription": "In-house obstetric and gynaecological ultrasound at Charitable Hospital, Saharanpur. PCPNDT Act registered unit with same-day reporting for most scans.",
    "sections": [
      {
        "title": "When ultrasound is advised",
        "paragraphs": [
          "In obstetrics, ultrasound helps confirm pregnancy, estimate gestational age, and monitor foetal growth and placental position. In gynaecology, pelvic ultrasound helps evaluate uterine fibroids, ovarian cysts, PCOS/PCOD, and causes of pelvic pain or abnormal bleeding."
        ]
      },
      {
        "title": "What to expect during the scan",
        "paragraphs": [
          "Ultrasound uses sound waves rather than radiation. Depending on the scan advised, you may be asked to arrive with a comfortably full bladder. Because radiology and pathology are in-house at Saharanpur Charitable Hospital, most reports are issued the same day."
        ]
      },
      {
        "title": "PCPNDT Act Compliance",
        "paragraphs": [
          "Our ultrasound unit is registered under the PCPNDT Act. Determination of the sex of a foetus is a criminal offence and is never carried out or disclosed here.",
          "Ultrasound is integrated with Gynaecology and Obstetrics OPD (Monday to Saturday, 11:00 AM to 6:00 PM; 24/7 emergency available) with Dr. Javeria Fatimah at Saharanpur Charitable Hospital And Research Institute."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is ultrasound available inside Saharanpur Charitable Hospital?",
        "answer": "Yes. Ultrasound is available in-house, and most reports are issued the same day. Our unit is registered under the PCPNDT Act, and the sex of the foetus is never disclosed."
      },
      {
        "question": "Do I need to bring any documents for a pregnancy ultrasound?",
        "answer": "Yes. Please bring a valid photo identity document, your doctor's prescription, and previous antenatal reports as required under PCPNDT Act regulations."
      }
    ]
  }
];

export interface ProcedureDepartmentMeta {
  departmentSlug: string;
  departmentName: string;
  specialtySchema: string;
  label: string;
  doctorSlugs: string[];
  isUltrasound?: boolean;
}

const GENERAL_SURGERY_SLUGS = new Set([
  "laparoscopic-gallbladder-removal",
  "hernia-repair-surgery",
  "appendectomy",
  "proctology-procedures",
]);

const GYNAECOLOGY_SLUGS = new Set([
  "normal-operative-delivery",
  "obstetric-gynaecological-ultrasound",
]);

export function getProcedureDepartment(slug: string): ProcedureDepartmentMeta {
  if (GENERAL_SURGERY_SLUGS.has(slug)) {
    return {
      departmentSlug: "general-surgery",
      departmentName: "General and Laparoscopic Surgery",
      specialtySchema: "Surgical",
      label: "General & Laparoscopic Surgery procedure",
      doctorSlugs: ["dr-ratnakar"],
    };
  }
  if (GYNAECOLOGY_SLUGS.has(slug)) {
    return {
      departmentSlug: "gynaecology",
      departmentName: "Gynaecology and Obstetrics",
      specialtySchema: "Gynecologic",
      label: "Gynaecology & Obstetrics service",
      doctorSlugs: ["dr-javeria-fatimah"],
      isUltrasound: slug === "obstetric-gynaecological-ultrasound",
    };
  }
  return {
    departmentSlug: "orthopaedics",
    departmentName: "Orthopaedics and Joint Replacement",
    specialtySchema: "Orthopaedic",
    label: "Orthopaedic procedure",
    doctorSlugs: ["dr-saamarthya-gupta", "dr-himanshu-verma"],
  };
}

export function getProceduresByDepartment(departmentSlug: string): Procedure[] {
  return proceduresData.filter(
    (procedure) => getProcedureDepartment(procedure.slug).departmentSlug === departmentSlug
  );
}

export function getProceduresForDoctor(doctorSlug: string): Procedure[] {
  return proceduresData.filter((procedure) =>
    getProcedureDepartment(procedure.slug).doctorSlugs.includes(doctorSlug)
  );
}

const ORTHOPAEDIC_CLUSTERS: Array<{
  id: string;
  title: string;
  parentConditionSlug: string;
  parentConditionLabel: string;
  slugs: string[];
}> = [
  {
    id: "joint-replacement",
    title: "Joint Replacement Procedures",
    parentConditionSlug: "knee-pain-arthritis",
    parentConditionLabel: "Knee Pain & Osteoarthritis",
    slugs: [
      "total-knee-replacement",
      "partial-knee-replacement",
      "total-hip-replacement",
      "partial-hip-replacement",
      "total-shoulder-replacement",
    ],
  },
  {
    id: "arthroscopy-soft-tissue",
    title: "Arthroscopy, Injections & Soft Tissue",
    parentConditionSlug: "ligament-tears",
    parentConditionLabel: "Ligament Tears (ACL/PCL) & Sports Injuries",
    slugs: [
      "operative-arthroscopy",
      "diagnostic-arthroscopy",
      "joint-aspiration-injection",
      "knee-ankle-strapping",
      "tendon-repair-lengthening",
    ],
  },
  {
    id: "fractures-plaster",
    title: "Fractures, Fixation, Traction & Plaster Casts",
    parentConditionSlug: "fractures-trauma",
    parentConditionLabel: "Fractures & Trauma",
    slugs: [
      "above-knee-full-plaster",
      "below-knee-full-plaster",
      "above-elbow-full-plaster",
      "colles-wrist-fracture-cast",
      "closed-fracture-reduction-pop",
      "closed-reduction-dislocation",
      "long-bone-orif",
      "femoral-neck-nail-plate-fixation",
      "femoral-neck-multiple-pinning",
      "finger-toe-fracture-fixation",
      "tension-band-wiring",
      "bone-grafting",
      "skeletal-traction",
      "skin-traction",
    ],
  },
  {
    id: "spine-hardware",
    title: "Spine & Implant Removal",
    parentConditionSlug: "chronic-back-pain",
    parentConditionLabel: "Back Pain & Sciatica",
    slugs: [
      "laminectomy-disc-excision",
      "removal-nails-wires-screws",
      "removal-orthopaedic-plates",
    ],
  },
];

export function getGroupedProceduresForDoctor(
  doctorSlug: string
): Array<{ title: string; procedures: Procedure[] }> {
  const doctorProcedures = getProceduresForDoctor(doctorSlug);
  if (!doctorProcedures.length) return [];

  if (doctorSlug !== "dr-saamarthya-gupta" && doctorSlug !== "dr-himanshu-verma") {
    return [{ title: "", procedures: doctorProcedures }];
  }

  const orderedClusterIds =
    doctorSlug === "dr-himanshu-verma"
      ? ["fractures-plaster", "joint-replacement", "arthroscopy-soft-tissue", "spine-hardware"]
      : ["joint-replacement", "arthroscopy-soft-tissue", "fractures-plaster", "spine-hardware"];

  const bySlug = new Map(doctorProcedures.map((proc) => [proc.slug, proc]));
  const used = new Set<string>();
  const groups: Array<{ title: string; procedures: Procedure[] }> = [];

  for (const clusterId of orderedClusterIds) {
    const cluster = ORTHOPAEDIC_CLUSTERS.find((item) => item.id === clusterId);
    if (!cluster) continue;
    const procedures = cluster.slugs
      .map((slug) => bySlug.get(slug))
      .filter((proc): proc is Procedure => Boolean(proc));
    if (procedures.length) {
      procedures.forEach((proc) => used.add(proc.slug));
      groups.push({ title: cluster.title, procedures });
    }
  }

  const remaining = doctorProcedures.filter((proc) => !used.has(proc.slug));
  if (remaining.length) {
    groups.push({ title: "Other Orthopaedic Procedures", procedures: remaining });
  }

  return groups;
}

export function getRelatedProceduresForSlug(slug: string): Procedure[] {
  const procedure = getProcedureBySlug(slug);
  if (!procedure) return [];

  if (procedure.relatedProcedureSlugs?.length) {
    return procedure.relatedProcedureSlugs
      .map((relatedSlug) => getProcedureBySlug(relatedSlug))
      .filter((item): item is Procedure => Boolean(item));
  }

  const dept = getProcedureDepartment(slug);
  if (dept.departmentSlug === "orthopaedics") {
    const cluster = ORTHOPAEDIC_CLUSTERS.find((item) => item.slugs.includes(slug));
    if (cluster) {
      return cluster.slugs
        .filter((itemSlug) => itemSlug !== slug)
        .map((itemSlug) => getProcedureBySlug(itemSlug))
        .filter((item): item is Procedure => Boolean(item))
        .slice(0, 3);
    }
  }

  return getProceduresByDepartment(dept.departmentSlug)
    .filter((item) => item.slug !== slug)
    .slice(0, 3);
}

export function getParentConditionForProcedure(
  slug: string
): { slug: string; label: string } | null {
  const procedure = getProcedureBySlug(slug);
  if (!procedure) return null;

  if (procedure.parentConditionSlug && procedure.parentConditionLabel) {
    return {
      slug: procedure.parentConditionSlug,
      label: procedure.parentConditionLabel,
    };
  }

  if (slug === "total-shoulder-replacement") {
    return { slug: "hip-shoulder-pain", label: "Hip & Shoulder Joint Pain" };
  }
  if (slug === "femoral-neck-nail-plate-fixation" || slug === "femoral-neck-multiple-pinning") {
    return { slug: "hip-shoulder-pain", label: "Hip & Shoulder Joint Pain" };
  }

  const cluster = ORTHOPAEDIC_CLUSTERS.find((item) => item.slugs.includes(slug));
  if (!cluster) return null;
  return {
    slug: cluster.parentConditionSlug,
    label: cluster.parentConditionLabel,
  };
}

export function getProcedureBySlug(slug: string): Procedure | undefined {
  return proceduresData.find((procedure) => procedure.slug === slug);
}
