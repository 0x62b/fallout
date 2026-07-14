import ImagePlaceholder from '@/components/shared/ImagePlaceholder'

export type ShowcaseProject = {
  id: number
  name: string
  repo_url: string | null
  banner_url: string | null
  video_url: string | null
}

export default function ShowcaseCard({ project }: { project: ShowcaseProject }) {
  return (
    <div className="w-72 shrink-0 bg-beige rounded-sm border-2 border-dark-brown flex flex-col overflow-hidden">
      <div className="w-full border-b-2 border-dark-brown" style={{ aspectRatio: '148 / 210' }}> {/* exact value for a5 size (magazine page) */}
        {project.banner_url ? (
          <img src={project.banner_url} alt={project.name} className="w-full h-full object-cover" />
        ) : (
          <ImagePlaceholder text="No banner" className="w-full h-full" />
        )}
      </div>
      <div className="p-3 flex items-center justify-between gap-2">
        {project.video_url ? (
          <a
            href={project.video_url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 font-bold text-dark-brown truncate hover:underline"
          >
            {project.name}
          </a>
        ) : (
          <span className="min-w-0 font-bold text-dark-brown truncate">{project.name}</span>
        )}
        {project.repo_url && (
          <a
            href={project.repo_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} repo on GitHub`}
            className="shrink-0 hover:opacity-70"
          >
            <img src="/logos/github-black.svg" alt="GitHub" className="w-5 h-5" />
          </a>
        )}
      </div>
    </div>
  )
}
