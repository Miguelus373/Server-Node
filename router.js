import url from 'url';
import {routes} from './routes.js'

export const router = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathName = parsedUrl.pathname
  const path = pathName.replace(/^\/+|\/+$\/g/, '')

  const handler = routes[path]

  if (handler) {
    handler(req, res);
  } else {
    res.writeHead(404)
    res.end('Not Found'); 
  }
}