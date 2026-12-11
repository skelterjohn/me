import { renderToStaticMarkup } from 'react-dom/server'
import RelilyPage from './RelilyPage.jsx'

export function render() {
  return renderToStaticMarkup(<RelilyPage />)
}
