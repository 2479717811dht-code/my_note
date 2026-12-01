import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { createMarkdownRenderer } = await import('vitepress')
const { parse, compileScript, compileTemplate } = require('@vue/compiler-sfc')
const { compile } = require('@vue/compiler-dom')
const postcss = require('postcss')
const root = fileURLToPath(new URL('../', import.meta.url))
const md = await createMarkdownRenderer(root,{ math:true },'/my_note/')
const manifest = JSON.parse(fs.readFileSync(root+'/docs/content/2026-autumn-sources.json','utf8'))
const pages = [...manifest.entries.map(e=>e.dest),'Guide/semester.md',...['Probability_Practice','Computer_Organization_Final','ADS_Discussions','Physics_II_Review'].map(x=>`Theory/${x}/index.md`)]
const errors=[]
const htmls=new Map()
for(const file of pages) {
  const source = fs.readFileSync(root+'/'+file,'utf8').replace(/^---\n[\s\S]*?\n---\n/,'')
  const html=md.render(source,{path:root+'/'+file,relativePath:file})
  htmls.set(file,html)
  if (/data-mjx-error|<mjx-merror|data-mml-node="merror"/.test(html)) errors.push({file,error:'Math rendering error'})
  try { compile('<div>'+html+'</div>',{mode:'module',onError:e=>errors.push({file,error:e.message,line:e.loc?.start?.line})}) } catch(e){ errors.push({file,error:e.message}) }
}
let links=0,images=0
for(const [file,html] of htmls) {
  for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let url=m[1];if(/^(?:https?:|data:|mailto:)/.test(url))continue
    const [location,hash]=url.split('#');let target=location.startsWith('/my_note/')?path.join(root,decodeURIComponent(location.slice(9))):location.startsWith('/')?path.join(root,decodeURIComponent(location.slice(1))):path.resolve(root,path.dirname(file),decodeURIComponent(location||path.basename(file)))
    if(/\.(png|jpg|jpeg|svg|webp|gif)$/i.test(target)) { images++;if(location.startsWith('/my_note/'))target=path.join(root,'public',decodeURIComponent(location.slice(9)));else if(location.startsWith('/'))target=path.join(root,'public',decodeURIComponent(location.slice(1)));if(!fs.existsSync(target))errors.push({file,error:'Missing image '+url});continue }
    links++
    target=target.replace(/\.html$/,'.md')
    const choices=[target,target+'.md',path.join(target,'index.md')]
    const exists=choices.find(p=>fs.existsSync(p)&&fs.statSync(p).isFile())
    if(!exists){errors.push({file,error:'Missing link '+url});continue}
    if(hash){const related=path.relative(root,exists).replaceAll('\\','/');const targetHtml=htmls.get(related);if(targetHtml&&!targetHtml.includes('id="'+decodeURIComponent(hash)+'"'))errors.push({file,error:'Missing anchor '+url})}
  }
}
for(const filename of ['CourseMatrix.vue','HomeIntro.vue','AsideOutlineTracker.vue']){
  const source=fs.readFileSync(root+'/.vitepress/theme/'+filename,'utf8');const {descriptor,errors:e}=parse(source);errors.push(...e.map(error=>({file:filename,error})))
  try {const script=compileScript(descriptor,{id:filename});const t=compileTemplate({source:descriptor.template.content,filename,id:filename,compilerOptions:{bindingMetadata:script.bindings}});errors.push(...t.errors.map(error=>({file:filename,error})))}catch(e){errors.push({file:filename,error:e.message})}
}
for(const file of ['custom.css','garden-refinements.css'])try{postcss.parse(fs.readFileSync(root+'/.vitepress/theme/'+file,'utf8'))}catch(e){errors.push({file,error:e.message})}
fs.mkdirSync(path.join(root, '.vitepress/cache'), { recursive: true })
fs.writeFileSync(path.join(root, '.vitepress/cache/content-validation.json'),JSON.stringify({pages:pages.length,links,images,errors},null,2))
console.log(JSON.stringify({pages:pages.length,links,images,errors:errors.slice(0,30),totalErrors:errors.length},null,2))
process.exitCode=errors.length?1:0
