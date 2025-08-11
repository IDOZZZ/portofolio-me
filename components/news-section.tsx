'use client'
import { useRef } from 'react'
import Image from "next/image"
import { ChevronRight } from 'lucide-react'

const newsItems = [
  { 
    image: "city landscape with buildings", 
    title: "Thrilled to announce that I'm co-founding", 
    subtitle: "Vercept! So excited to build what's next. 🚀",
    date: "Nov, 2024" 
  },
  // { 
  //   image: "colorful abstract art", 
  //   title: "MolMo won the Best Paper Honorable Mention", 
  //   subtitle: "at CVPR 2025!",
  //   date: "Jun, 2025" 
  // },
  // { 
  //   image: "robotic characters", 
  //   title: "ProcTHOR won the Outstanding Paper Award", 
  //   subtitle: "at NeurIPS 2022!",
  //   date: "Nov, 2022" 
  // },
  // { 
  //   image: "3d objects and tools", 
  //   title: "Excited to announce", 
  //   subtitle: "Objaverse, a massive dataset of 3D objects with broad applications across AI.",
  //   date: "Dec, 2022" 
  // },
  // { 
  //   image: "forest path scene", 
  //   title: "Thrilled to continue at UW for my Ph.D.", 
  //   subtitle: "working with Ali Farhadi and at AI2.",
  //   date: "Apr, 2023" 
  // },
  // { 
  //   image: "research laboratory", 
  //   title: "New research on multimodal AI", 
  //   subtitle: "Published in Nature AI journal.",
  //   date: "Mar, 2023" 
  // }
]

export function NewsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' })
    }
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 font-sans">News</h2>
        <button
          onClick={scrollRight}
          className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer p-2"
          type="button"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-scroll pb-4"
        style={{ 
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {newsItems.map((item, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden flex-shrink-0 w-40 shadow-sm hover:shadow-md transition-shadow">
            <Image
              src={`/abstract-geometric-shapes.png?height=120&width=160&query=${item.image}`}
              alt={item.title}
              width={160}
              height={120}
              className="object-cover w-full h-28"
            />
            <div className="p-3">
              <p className="text-sm font-medium text-gray-900 mb-1 leading-tight">{item.title}</p>
              <p className="text-xs text-blue-600 mb-2 leading-tight">{item.subtitle}</p>
              <p className="text-xs text-gray-400">{item.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
