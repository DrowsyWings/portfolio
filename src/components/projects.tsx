import React from 'react';
import ProjectCard from './projectCard';
import Reveal from './Reveal';
import { projectsData } from '../projects/project';
import './projects.scss';

export interface ProjectData {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  skills: string[];
  links: {
    preview?: string;
    github?: string;
  };
}

const Projects: React.FC = () => {
  return (
    <section id="projects" className="projects-section">
      <Reveal className="projects-header">
        <h2 className="projects-title">Projects</h2>
        <div className="title-underline"></div>
      </Reveal>

      <div className="projects-container">
        {projectsData.map((proj, index) => (
          <Reveal key={proj.title} delay={Math.min(index, 3) * 60}>
            <ProjectCard
              title={proj.title}
              description={proj.description}
              skills={proj.skills}
              links={proj.links}
              image={proj.image}
              imageAlt={proj.imageAlt}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
