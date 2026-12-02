import React from 'react';

const OptimizedImage = ({ src, alt, eager = false, ...rest }) => {
  const webpSrc = /\.(jpg|jpeg|png)$/i.test(src)
    ? src.replace(/\.(jpg|jpeg|png)$/i, '.webp')
    : null;

  return (
    <picture>
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        {...rest}
      />
    </picture>
  );
};

export default OptimizedImage;
