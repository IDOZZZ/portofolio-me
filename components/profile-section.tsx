import Image from "next/image"
import { Github, Twitter, Mail, MapPin, FileText } from 'lucide-react'
import { Button } from "@/components/ui/button"

import { cn } from "@/lib/utils"

interface ProfileSectionProps {
  className?: string
}

export function ProfileSection({ className }: ProfileSectionProps) {
  return (
    <div className={cn("w-[340px] flex-shrink-0", className)}>
      <div className="p-6">
        {/* Profile Photo */}
        <div className="mb-6">
          <Image
            src="/profile-1.jpg"
            alt="Profile photo"
            width={900}
            height={900}
            className="rounded-lg object-cover object-center w-full h-[260px] bg-gray-100"
            priority
          />
        </div>
        
        {/* Name and Title */}
        <div className="mb-4">
          <h1 className="text-2xl font-medium text-gray-700">Ahmad Tantra</h1>
          <p className="text-gray-600 mb-2">Software Engineer</p>

          {/* Social Links */}
          <div className="flex gap-3 mb-2">
            <Button variant="ghost" size="sm" className="p-2" aria-label="GitHub Profile">
              <Github className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2" aria-label="Twitter Profile">
              <Twitter className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2" aria-label="Email Contact">
              <Mail className="w-4 h-4" />
            </Button>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 mb-4"></div>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>tantraahmad7@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Yogyakarta</span>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span>CV (as of early 2023)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
