const controls = document.querySelector('.cv-zoom')
const viewport = document.querySelector('.cv-viewport')
const levels = [100, 125, 150, 200, 250, 300]
let level = 0

controls.hidden = false
controls.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  const step = Number(button.dataset.step)
  const next = step ? level + step : 0
  if (next === level || next < 0 || next >= levels.length) return

  // Keep the same point in the document just under the sticky toolbar.
  const top = viewport.getBoundingClientRect().top
  const offset = Math.max(0, controls.parentElement.getBoundingClientRect().bottom - top)
  const ratio = levels[next] / levels[level]
  const left = (viewport.scrollLeft + viewport.clientWidth / 2) * ratio - viewport.clientWidth / 2
  level = next
  viewport.style.setProperty('--zoom', levels[level] + '%')
  viewport.scrollLeft = left
  if (offset) window.scrollBy({ top: offset * (ratio - 1), behavior: 'instant' })
  for (const img of viewport.querySelectorAll('img')) img.sizes = img.clientWidth + 'px'
  controls.querySelector('[data-step="-1"]').disabled = level === 0
  controls.querySelector('[data-step="1"]').disabled = level === levels.length - 1
  controls.querySelector('[data-step="0"]').textContent = levels[level] + '%'
})
