import { Globe2, Lightbulb, Sparkles, Target, Wrench } from 'lucide-react'
import { GithubIcon } from '../ui/BrandIcons'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

/**
 * ProjectModal — Detail proyek: tantangan, solusi, tech stack, tautan.
 */
export default function ProjectModal({ project, open, onClose }) {
  if (!project) return null

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={project.title}
      subtitle={`${project.categoryLabel} · ${project.year} · ${project.role}`}
      labelledById="project-modal-title"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(193,232,255,0.18)] bg-white/[0.04] px-4 py-2 text-sm text-body transition-colors hover:border-cyan/50 hover:text-cyan-light"
              >
                <GithubIcon size={15} />
                GitHub
              </a>
            )}
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-cyan/10 px-4 py-2 text-sm text-cyan-light transition-colors hover:bg-cyan/18"
              >
                <Globe2 size={15} />
                Live Demo
              </a>
            )}
          </div>

          <Button variant="primary" size="sm" onClick={onClose}>
            Tutup
          </Button>
        </div>
      }
    >
      <div className="space-y-8">
        {/* Tech stack */}
        <div>
          <div className="mb-3.5 flex items-center gap-2">
            <Wrench size={15} className="text-amber" />
            <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-haze uppercase">
              Tech Stack
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} accent={project.accent}>
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Tantangan */}
        <div className="rounded-2xl border border-[rgba(193,232,255,0.12)] bg-white/[0.025] p-5">
          <div className="mb-3 flex items-center gap-2">
            <Target size={16} className="text-violet" />
            <h4 className="text-sm font-bold text-ink">Tantangan</h4>
          </div>
          <p className="text-[14px] leading-relaxed text-body/85">
            {project.challenge}
          </p>
        </div>

        {/* Solusi */}
        <div className="rounded-2xl border border-cyan/20 bg-cyan/[0.04] p-5">
          <div className="mb-3 flex items-center gap-2">
            <Lightbulb size={16} className="text-cyan" />
            <h4 className="text-sm font-bold text-ink">Solusi</h4>
          </div>
          <p className="text-[14px] leading-relaxed text-body/85">
            {project.solution}
          </p>
        </div>

        {/* Highlight */}
        {project.highlights?.length > 0 && (
          <div>
            <div className="mb-3.5 flex items-center gap-2">
              <Sparkles size={15} className="text-amber" />
              <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-haze uppercase">
                Highlight
              </h4>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-3">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-xl border border-amber/20 bg-amber/[0.06] px-4 py-3 text-[13px] leading-snug font-medium text-amber-light"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  )
}
