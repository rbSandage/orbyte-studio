import ServiceCard from '../ServiceCard'
import { Code } from 'lucide-react'

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        icon={Code}
        title="Web Development"
        description="Build fast, scalable, and beautiful websites that engage users and drive results."
        features={[
          "Custom web applications",
          "E-commerce solutions",
          "Progressive web apps"
        ]}
        index={0}
      />
    </div>
  )
}
