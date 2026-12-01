import { projects, projectPath } from '~/data/projects'
export default defineEventHandler(event => {
 setHeader(event,'Content-Type','application/xml; charset=utf-8')
 const paths=['/','/developpement-web-bretagne',...projects.map(p=>projectPath(p.key))]
 return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>https://florent-huitric.fr'+path+'</loc></url>').join('')+'</urlset>'
})
