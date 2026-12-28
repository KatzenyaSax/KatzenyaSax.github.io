const search = document.querySelector('#search')
if (search) {
  search.closest('.filter').hidden = false
  const rows = [...document.querySelectorAll('.archive .row')]
  const empty = document.querySelector('#empty')
  function filter() {
    const q = search.value.toLowerCase().trim().split(/\s+/)
    let count = 0
    for (const row of rows) {
      const terms = row.dataset.terms.toLowerCase()
      row.hidden = !q.every(word=>terms.includes(word))
      if (!row.hidden) count++
    }
    document.querySelector('#count').textContent = count + ' 篇'
    empty.hidden = count > 0
  }
  search.addEventListener('input', filter)
  empty.querySelector('button').addEventListener('click', () => {
    search.value = ''
    filter()
    search.focus()
  })
  window.addEventListener('pageshow', filter)
  if (location.hash === '#search') search.focus({preventScroll:true})
}
const current = document.querySelector('.sections [aria-current]')
if (current) current.parentElement.scrollLeft = Math.max(0, current.offsetLeft - current.parentElement.offsetWidth / 2)

const mobile = document.querySelector('.mobile-toc')
if (mobile) {
  mobile.addEventListener('click', event => {
    if (event.target.closest('a')) mobile.open = false
  })
  const links = [...document.querySelectorAll('.outline .toc-link')]
  const entries = links.map(link => ({link, node:document.getElementById(decodeURIComponent(link.hash.slice(1)))})).filter(e=>e.node)
  let active
  function highlight() {
    if (mobile.offsetWidth) return
    // Allow for the 1em scroll margin without selecting a closely following subheading.
    const item = entries.findLast(entry => entry.node.getBoundingClientRect().top < 48)
    if (active === item) return
    active?.link.removeAttribute('aria-current')
    active = item
    if (!active) return
    active.link.setAttribute('aria-current','location')
    const panel = active.link.closest('.outline')
    const top = active.link.offsetTop
    if (top < panel.scrollTop || top + active.link.offsetHeight > panel.scrollTop + panel.clientHeight) {
      panel.scrollTop = Math.max(0,top - panel.clientHeight/2)
    }
  }
  window.addEventListener('scroll',highlight,{passive:true})
  highlight()
}
for (const fig of document.querySelectorAll('figure.highlight')) {
  const pre = fig.querySelector('.code pre')
  if (!pre || !navigator.clipboard) continue
  const bar = document.createElement('div')
  const copy = document.createElement('button')
  bar.className = 'code-tools'
  bar.textContent = (fig.classList[1] || 'code').toUpperCase()
  copy.textContent = '复制代码'
  copy.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(pre.innerText)
      copy.textContent = '已复制'
    } catch {
      copy.textContent = '请选中代码手动复制'
    }
    setTimeout(()=>{copy.textContent='复制代码'},2200)
  })
  bar.append(copy)
  fig.before(bar)
}
