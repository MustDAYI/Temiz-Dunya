import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProjectData } from '../types/index.ts';
import {
  CalculationPeriod,
  calculateRatio,
  formatRatioSentence,
  formatKarapinarRatioSentence,
} from '../lib/calculations.ts';

interface ProjectCardProps {
  project: ProjectData;
  nationalRevenue: number;
  selectedPeriod: CalculationPeriod;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, nationalRevenue, selectedPeriod }) => {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const karapinar = project.id === 'karapinar-ges' ? formatKarapinarRatioSentence(selectedPeriod) : null;
  const ratio = karapinar ? karapinar.ratio : calculateRatio(nationalRevenue, project.costTL);
  const sentence = karapinar ? karapinar.sentence : formatRatioSentence(ratio);
  const isRepresentative = project.id === 'dikili-atik-su';

  return (
    <article className={`project-card ${project.isFeatured ? 'is-featured' : ''}`}>
      <figure className="project-photo">
        <img src={project.imageSrc} alt={project.imageAlt} loading="lazy" />
        {isRepresentative && <figcaption>Temsili fotoğraf</figcaption>}
      </figure>

      <div className="project-body">
        <p className="project-place">
          <span>{project.location}</span>
          <span>{project.statusBadge}</span>
        </p>
        <h3>{project.title}</h3>
        {project.note && <p className="project-note">{project.note}</p>}

        <div
          className="cigarette-bar"
          role="img"
          aria-label={`Hasılatın yatırıma oranı: %${Math.round(ratio * 100)}`}
        >
          <span className="cigarette-filter" />
          <span className="cigarette-track">
            <span className="cigarette-paper" style={{ width: `${Math.min(Math.max(ratio * 100, 2), 100)}%` }} />
          </span>
        </div>
        <p className="project-ratio">{sentence}</p>
        {karapinar?.highlightMessage && <p className="project-note">{karapinar.highlightMessage}</p>}

        <dl className="project-facts">
          {project.indicators.map((indicator) => (
            <div key={indicator.label}>
              <dt>{indicator.label}</dt>
              <dd className="num-tabular">
                {indicator.value}
                {indicator.subLabel && <small>{indicator.subLabel}</small>}
              </dd>
            </div>
          ))}
        </dl>

        {project.detailsNote && (
          <div className="disclosure">
            <button type="button" onClick={() => setIsDetailsOpen(!isDetailsOpen)} aria-expanded={isDetailsOpen}>
              <span>Hesap detayı ve kur bilgisi</span>
              <ChevronDown size={18} aria-hidden="true" />
            </button>
            {isDetailsOpen && <p>{project.detailsNote}</p>}
          </div>
        )}
      </div>
    </article>
  );
};
