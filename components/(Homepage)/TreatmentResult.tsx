'use client'

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { ArrowLeftRight } from 'lucide-react'

// Before & After Slider Component
const BeforeAfterSlider = ({ beforeImage, afterImage }) => {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)
  const animRef = useRef(null)

  const handleSliderMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const clientX = e.clientX || e.touches?.[0]?.clientX
    if (!clientX) return

    if (animRef.current) cancelAnimationFrame(animRef.current)
    animRef.current = requestAnimationFrame(() => {
      const x = clientX - rect.left
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
      setSliderPosition(percentage)
    })
  }

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-72 sm:h-96 lg:h-[420px] rounded-2xl overflow-hidden select-none cursor-ew-resize shadow-md"
      onMouseMove={(e) => isDragging && handleSliderMove(e)}
      onTouchMove={(e) => handleSliderMove(e)}
      onMouseUp={() => setIsDragging(false)}
      onTouchEnd={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
    >
      <Image 
        src={afterImage} 
        alt="After Treatment" 
        fill 
        className="object-cover" 
      />

      <div 
        className="absolute inset-0 overflow-hidden" 
        style={{ width: `${sliderPosition}%` }}
      >
        <div className="absolute inset-0 w-full h-full" style={{ width: 'var(--slider-width, 100%)' }}>
          <Image 
            src={beforeImage} 
            alt="Before Treatment" 
            fill 
            className="object-cover max-w-none" 
          />
        </div>
      </div>

      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[var(--color-primary-dark)] text-[var(--color-text-light)] flex items-center justify-center shadow-lg border-2 border-white">
          <ArrowLeftRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  )
}

const TreatmentResults = () => {
  return (
    <section className="bg-[var(--color-bg-light)] py-12 sm:py-16 lg:py-20"><div className="mx-auto flex max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="text-center max-w-xl mb-10 sm:mb-12 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-text-muted)]"></span>
          TREATMENT RESULTS
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-primary-dark)] tracking-tight">
          Explore Hospital Facilities<br />Patient Care
        </h2>
      </div>

      {/* Before & After Comparison Cards Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        <BeforeAfterSlider 
          beforeImage="/hospital_assets/scha_interior.jpg" 
          afterImage="/hospital_assets/charitable_hospital_saharanpur.avif" 
        />
        <BeforeAfterSlider 
          beforeImage="/services/patient_test.jpg" 
          afterImage="/testimonials/Rajendran_Pillai_patient_testimonial.JPG" 
        />
      </div>
    </div></section>
  )
}

export default TreatmentResults