import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import projects from './data/projects.json';
import OptimizedImage from './components/OptimizedImage';
import LazyVideo from './components/LazyVideo';
import { trackEvent } from './analytics';

import OutIcon from './diagonal-arrow.svg';
import RightArrow from './rightarrow.svg';

const ProjectCard25 = () => {
  const scrollRefs = useRef([]);
  const [hideArrow, setHideArrow] = useState({});

  const handleNext = (projectIndex) => {
    const container = scrollRefs.current[projectIndex];
    if (!container) return;
    const scrollAmount = container.clientWidth;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  useEffect(() => {
    const containers = scrollRefs.current;
    const cleanups = [];

    const handleScroll = (projectIndex) => {
      const container = containers[projectIndex];
      if (!container) return;

      const scrollWidth = container.scrollWidth;
      const clientWidth = container.clientWidth;
      const scrollLeft = container.scrollLeft;

      if (scrollLeft + clientWidth >= scrollWidth - 100) {
        setHideArrow((prev) => ({
          ...prev,
          [projectIndex]: true,
        }));
      } else {
        setHideArrow((prev) => ({
          ...prev,
          [projectIndex]: false,
        }));
      }
    };

    projects.forEach((_, index) => {
      const container = containers[index];
      if (!container) return;

      const onScroll = () => handleScroll(index);
      container.addEventListener('scroll', onScroll, { passive: true });
      handleScroll(index); // Initial check

      const media = container.querySelectorAll('img, video');
      media.forEach((el) => {
        el.addEventListener('load', onScroll, { once: true });
        el.addEventListener('loadedmetadata', onScroll, { once: true });
      });

      cleanups.push(() => {
        container.removeEventListener('scroll', onScroll);
        media.forEach((el) => {
          el.removeEventListener('load', onScroll);
          el.removeEventListener('loadedmetadata', onScroll);
        });
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div>
      <div className='project__container'>
        
      {projects.map((project, index) => (
        <div key={index} className="project__card">
          
          {/* Left Column: Media Scroll */}
          <div className="project__image-container">
            <div 
              className={project.media.length > 1 ? 'image-scroll' : ''} 
              ref={(el) => (scrollRefs.current[index] = el)}
              style={project.media.length === 1 ? { width: '99%', height: '100%', objectFit:'cover', verticalAlign:'middle' } : {}}
              >
              {project.media.map((item, i) => (
                  <div
                    key={i}
                    className="image-scroll__item"
                      >
                    {item.type === 'image' ? (
                      <OptimizedImage
                        src={item.src}
                        alt={`${project.title} – preview ${i + 1}`}
                        eager={index === 0 && i === 0}
                        style={{ height: project.media.length === 1 ? '100%' : '99%' }}
                      />
                    ) : (
                      <LazyVideo
                        src={item.src}
                        aria-label={`${project.title} – preview video ${i + 1}`}
                        style={{height:'99%'}}
                      />
                    )}
                </div>
              ))}
              
            </div>

              {project.media.length > 1 && !hideArrow[index] && (
                <button
                  type="button"
                  className="next-btn"
                  aria-label={`Scroll ${project.title} gallery right`}
                  onClick={() => handleNext(index)}
                >
                  <img src={RightArrow} alt="" aria-hidden="true" className="right-arrow" />
                </button>
              )}

          </div>

          {/* Right Column: Project Details */}
          <div className="project__details">
            <h2 className='project__title'>{project.url ? (project.hasprojectpage ? 
              (<Link
                  to={project.url.startsWith('/') ? project.url : `/${project.url}`} 
                  onClick={() => {
                    trackEvent('project_click', {
                      project_title: project.title,
                      link_type: 'internal',
                    });
                  }}
                  >
                    {project.title}
                  </Link>
              ) : (
              <>
                <a 
                  href={project.url} 
                  target='_blank' 
                  rel="noopener noreferrer" 
                  onClick={() => {
                    trackEvent('project_click', {
                      project_title: project.title,
                      link_type: 'external',
                    });
                  }}
                >
                        {project.title} <img src={OutIcon} alt='' aria-hidden='true' className='out-icon' />
                </a>
              </> )) : (<>{project.title}</>)}</h2>
            <p><span className='project__role' dangerouslySetInnerHTML={{ __html: project.role }}></span> ({project.year})</p>

            <p className="project__description">{project.description}</p>

            {project.awards && project.awardLinks && project.awards.length === project.awardLinks.length && project.awards.map((award, awardIndex) => (
              <a key={awardIndex} href={project.awardLinks[awardIndex]} className='project__award' target='_blank' rel='noopener noreferrer' >{award}</a>))}

          </div>
        </div>
      ))}

      </div>

    </div>
  )
}

export default ProjectCard25;
