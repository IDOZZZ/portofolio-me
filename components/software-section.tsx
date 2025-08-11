import { Badge } from "@/components/ui/badge"

const softwareProjects = [
  { name: "ai2-thor", description: "Interactive 3D environments", stars: "1.2k", language: "Python" },
  { name: "objaverse", description: "3D object dataset tools", stars: "856", language: "Python" },
  { name: "allenact", description: "Reinforcement learning framework", stars: "743", language: "Python" },
  { name: "prior", description: "Embodied AI toolkit", stars: "432", language: "Python" },
  // { name: "manipulathor", description: "Object manipulation simulator", stars: "298", language: "Python" },
  // { name: "robothor", description: "Robotic simulation environment", stars: "567", language: "Python" },
  // { name: "habitat-lab", description: "Embodied AI research platform", stars: "445", language: "Python" },
  // { name: "procthor", description: "Procedural environment generation", stars: "234", language: "Python" },
  // { name: "objathor", description: "Object-centric AI environments", stars: "189", language: "Python" },
  // { name: "ai2-ithor", description: "Interactive indoor environments", stars: "156", language: "Python" }
]

export function SoftwareSection() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6 font-sans">Software</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {softwareProjects.map((software, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-blue-600 hover:underline cursor-pointer">
                  allenai/{software.name}
                </h4>
                <Badge variant="outline" className="text-xs">Framework</Badge>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">{software.description}</p>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span>{software.language}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>⭐</span>
                <span>{software.stars}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>🍴</span>
                <span>{Math.floor(parseInt(software.stars.replace('k', '00')) / 10)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
