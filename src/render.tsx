import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Site } from './Site'

export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <Site />
    </StaticRouter>
  )
}
