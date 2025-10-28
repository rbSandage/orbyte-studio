import ProjectCard from '../ProjectCard'
import projectImage from '@assets/generated_images/E-commerce_website_showcase_project_b6a42ade.png'

export default function ProjectCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ProjectCard
        image={projectImage}
        title="E-Commerce Platform"
        client="Fashion Retail Co."
        category="Development"
        tags={["Web Dev", "E-commerce", "React"]}
        index={0}
      />
    </div>
  )
}
