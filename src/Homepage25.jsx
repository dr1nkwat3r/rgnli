import React, { useRef, useState, useEffect } from 'react';
import { Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom';
import './homepage25.scss';
import { getRouteMeta, normalizePath, SITE_URL } from './routes';
import { trackEvent } from './analytics';

import EditorialIllus from './pages/EditorialIllus25';
import ProjectCard25 from './ProjectCard25';
import WhynotWebsite from './pages/WhynotWebsite25';

const Homepage25 = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const headerContainerRef = useRef(null);
    const [headerHeight, setHeaderHeight] = useState(0);

    const pathname = normalizePath(location.pathname);
    const isHomepage = pathname === '/';

    const handleClick = (platform) => {
        trackEvent('social_click', { platform });
      };

    useEffect(() => {
        // Preserve backward compatibility for old HashRouter links (e.g. /#/editorial-illustrations)
        if (window.location.hash && window.location.hash.startsWith('#/')) {
            const targetPath = window.location.hash.slice(1);
            navigate(targetPath, { replace: true });
        }
    }, [navigate]);

    useEffect(() => {
        const meta = getRouteMeta(pathname);
        document.title = meta.title;

        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) descTag.setAttribute('content', meta.description);

        const canonicalTag = document.querySelector('link[rel="canonical"]');
        if (canonicalTag) {
            canonicalTag.setAttribute('href', meta.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${meta.path}`);
        }
    }, [pathname]);

    useEffect(() => {
        const headerEl = headerContainerRef.current;
        if (!headerEl) return;

        const calculateHeaderHeight = () => {
            const height = headerEl.offsetHeight;
            if (height > 0) {
                setHeaderHeight(height);
            }
        };

        calculateHeaderHeight();

        let resizeObserver;
        if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(calculateHeaderHeight);
            resizeObserver.observe(headerEl);
        }

        window.addEventListener('resize', calculateHeaderHeight);

        return () => {
            window.removeEventListener('resize', calculateHeaderHeight);
            if (resizeObserver) resizeObserver.disconnect();
        };
    }, []);
  
  return (
        <div className='homepage25'>
                <div className='sticky-scroll'>
                    <div className='sticky'>
                        <header className='header__container' ref={headerContainerRef} >
                                <div className='header__top top1'>
                                    <span className='headerspan'><NavLink to='/' className='top1__home'>Digital Designer</NavLink></span>
                                    <span className='headerspan top1__hello'>Hello!</span>
                                </div>
                                <div className='header__top top2'>
                                    <div className='hero-name' aria-hidden='true'><span>R</span><span>E</span><span>G</span><span>I</span><span>N</span><span>A</span></div>
                                    <div className='header__contact'>
                                        <p><a href='mailto:rgnahli@gmail.com' target='_blank' rel='noopener noreferrer' onClick={() => handleClick("email")}>Email</a></p>
                                        <p><a href='https://www.linkedin.com/in/rgnli/' target='_blank' rel='noopener noreferrer' onClick={() => handleClick("linkedin")}>LinkedIn</a></p>
                                        <p><a href='https://docs.google.com/document/d/1ml1_4ZsLiDaRrXvTk1zU-q1xDBKDKXudOORi54jNG2g/edit?usp=sharing' target='_blank' rel='noopener noreferrer' onClick={() => handleClick("resume")}>Résumé</a></p>
                                    </div>
                                </div>
                                <div className='hero-name h1-small' aria-hidden='true'><span>LI</span></div>
                        </header>
                    </div>
                
                    <div
                        className='header__intro'
                        style={headerHeight > 0 ? { '--header-offset': `${headerHeight + 140}px` } : undefined}
                    >

                        <RouteChecker headerHeight={headerHeight} />
                        { isHomepage && (<div><h1 className='sr-only'>Regina Li – Digital Designer</h1><p>Regina enjoys transforming complex topics into engaging visual narratives, blending design, code, and curiosity. She is currently a <span style={{ whiteSpace:'nowrap', fontWeight:'500' }}>Web Designer & Developer</span> at NASA's Goddard Space Flight Center, where she shapes projects from concept and design to code.</p>
                        </div>) }

                        {/* I enjoy turning complex topics into visual experiences and informative graphics. Blending design, code, and curiosity to craft compelling visual stories. */}
                        
                        <nav className='nav-container' aria-label='Primary navigation'>
                            <NavLink to="/" end className={({ isActive }) => isActive ? "nav active" : "nav"}>Projects</NavLink>
                            <NavLink to="/editorial-illustrations" className={({ isActive }) => isActive ? "nav active" : "nav"} onClick={() => trackEvent('nav_click', { label: 'Editorial Illustrations' })}>Editorial illustrations</NavLink>
                            
                        </nav>
                        <hr className='header__hr'/>
                    </div>

                        <main>
                            <Routes>
                                <Route path="/" element={<ProjectCard25 />} />
                                <Route path="/editorial-illustrations" element={<EditorialIllus />} />
                                <Route path="/whynot-website-redesign" element={<WhynotWebsite />} />
                            </Routes>
                        </main>

                        <footer>
    
                            <div>© {new Date().getFullYear()} Regina Li. <br/> <i>rgnli.com</i></div>
                            <div>
                                Regina is made in Malaysia and based in Washington, D.C.<br/>
                                This site is built with React.js and hosted on <a href='https://github.com/dr1nkwat3r' target='_blank' rel='noopener noreferrer'>Github</a>.
                            </div>
                            <div>
                                <a href='mailto:rgnahli@gmail.com' target='_blank' rel='noopener noreferrer' onClick={() => handleClick("email")}>email</a> – <a href='https://www.linkedin.com/in/rgnli/' target='_blank' rel='noopener noreferrer' onClick={() => handleClick("linkedin")}>linkedin</a> - <a href='https://www.instagram.com/rg1na/' target='_blank' rel='noopener noreferrer' onClick={() => handleClick("instagram")}>instagram</a>
                                
                            </div>
                
                        </footer>

        
                        
                </div>
                
            
        </div>
  );
};

const RouteChecker = ({ headerHeight }) => {
    const location = useLocation();
    
    useEffect(() => {
        const pathname = normalizePath(location.pathname);
        const noScrollRoutes = ['/', '/editorial-illustrations'];
        
        if (!noScrollRoutes.includes(pathname)) {
            setTimeout(() => {
                window.scrollTo({
                    top: headerHeight + 100, 
                    behavior: 'instant'
                });
            }, 100);
        }
    }, [location, headerHeight]);
    
    return null;
};

export default Homepage25