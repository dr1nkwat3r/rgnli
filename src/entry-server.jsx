import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Homepage25 from './Homepage25';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Homepage25 />
      </StaticRouter>
    </StrictMode>
  );
}
