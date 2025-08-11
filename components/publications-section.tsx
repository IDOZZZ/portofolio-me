
import Image from "next/image"
import { ExternalLink } from 'lucide-react'
import { Button } from "@/components/ui/button"

const publications = [
  {
    title: "Metrics and PaLM2: Open Weights and Open Data for State-of-the-Art Vision Language Models",
    authors: "Matt Deitke, Christopher Clark, Sangho Lee, Rohun Tripathi, Yue Yang, Jae Sung Park, Mohammadreza Salehi, Niklas Muennighoff, Kyle Lo, Luca Soldaini, Jenia Jitsev, Thomas Wolf, Raffaele Castagno, Iz Beltagy, Matthew E. Peters, Noah A. Smith, Hannaneh Hajishirzi",
    venue: "arXiv preprint arXiv:2312.06648",
    year: "2023",
    image: "computer vision model architecture",
    abstract: "We introduce Metrics, a family of multimodal large language models (MLLMs) designed to understand and reason about visual content. Our models achieve state-of-the-art performance on a wide range of multimodal benchmarks while maintaining competitive text-only performance.",
    links: ["PDF", "Code", "Demo"]
  },
  // {
  //   title: "Objaverse-XL: A Universe of 10M+ 3D Objects",
  //   authors: "Matt Deitke, Ruoshi Liu, Matthew Wallingford, Huong Ngo, Oscar Michel, Aditya Kusupati, Alan Fan, Christian Laforte, Vikram Voleti, Samir Yitzhak Gadre, Eli VanderBilt, Aniruddha Kembhavi, Carl Vondrick, Georgia Gkioxari, Kiana Ehsani, Roozbeh Mottaghi, Ali Farhadi",
  //   venue: "Advances in Neural Information Processing Systems (NeurIPS)",
  //   year: "2023",
  //   image: "3d objects collection",
  //   abstract: "We present Objaverse-XL, a dataset of over 10 million 3D objects with descriptive captions. This massive collection enables training of large-scale 3D understanding models and represents the largest publicly available dataset of 3D objects.",
  //   links: ["PDF", "Dataset", "Code"]
  // },
  // {
  //   title: "Objaverse: A Universe of Annotated 3D Objects",
  //   authors: "Matt Deitke, Dustin Schwenk, Jordi Salvador, Luca Weihs, Oscar Michel, Eli VanderBilt, Ludwig Schmidt, Kiana Ehsani, Aniruddha Kembhavi, Ali Farhadi",
  //   venue: "Computer Vision and Pattern Recognition (CVPR)",
  //   year: "2023",
  //   image: "annotated 3d objects",
  //   abstract: "We introduce Objaverse, a large dataset of over 800K annotated 3D objects. Each object comes with rich metadata including material properties, lighting conditions, and semantic annotations, enabling comprehensive 3D understanding research.",
  //   links: ["PDF", "Dataset", "Code"]
  // }
]

export function PublicationsSection() {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 font-sans">Publications</h2>
      <div className="space-y-8">
        {publications.map((paper, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-6 pb-8 border-b border-gray-100 last:border-b-0">
            <div className="flex-shrink-0">
              <Image
                src={`/abstract-geometric-shapes.png?height=180&width=240&query=${paper.image}`}
                alt={paper.title}
                width={240}
                height={180}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                {paper.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">{paper.authors}</p>
              <p className="text-sm font-medium text-blue-600 mb-3">
                {paper.venue}, {paper.year}
              </p>
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                {paper.abstract}
              </p>
              <div className="flex gap-2">
                {paper.links.map((link, linkIndex) => (
                  <Button key={linkIndex} variant="outline" size="sm">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    {link}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
