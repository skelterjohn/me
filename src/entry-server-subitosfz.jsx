import { renderToStaticMarkup } from 'react-dom/server'
import SubitoSfzPage from './SubitoSfzPage.jsx'

export function render() {
  return renderToStaticMarkup(<SubitoSfzPage />)
}
