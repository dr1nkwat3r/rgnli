import React from 'react';
import { Link } from 'react-router-dom';

import collages from '../data/collages.json';
import OptimizedImage from '../components/OptimizedImage';
import LazyVideo from '../components/LazyVideo';

const EditorialIllus = () => {
  return (
    <div className='detail-page detail-page-padding'>
        <h1 className='sr-only'>Editorial Illustrations – Regina Li</h1>
        <div className='detail-padding' />

                <div className='gallery-grid'>
                    {collages.map((collage, i) => (
                    <div className='gallery-grid__item' key={i}>
                    {collage.type === 'image' ? (
                        <OptimizedImage src={collage.media} alt={collage.title} eager={i < 2} />
                    ) : collage.type === 'video' ? (
                        <LazyVideo src={collage.media} aria-label={collage.title} />
                    ) : null}
                        <span className='gallery-grid__caption'>
                            {collage.articleLink ?  <a href={collage.articleLink} target='_blank' rel='noopener noreferrer'>{collage.title}</a> : <>{collage.title}</>}
                        </span>
                    </div>
                    ))}

                </div>


            <div className='detail-padding' />
            <Link to='/' className='nav'>↼ Back</Link>
    </div>
  )
}

export default EditorialIllus
