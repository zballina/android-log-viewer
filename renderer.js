let filterText = ''

function startLogcat () {
  window.logcatAPI.start()
}

function stopLogcat () {
  window.logcatAPI.stop()
}

function clearLogs () {
  document.getElementById('logs').innerHTML = ''
}

document.getElementById('filter').addEventListener('input', (e) => {
  filterText = e.target.value.toLowerCase()
})

window.logcatAPI.onLog((data) => {
  const logContainer = document.getElementById('logs')
  const lines = data.split('\n')
  lines.forEach(line => {
    if (filterText && !line.toLowerCase().includes(filterText)) return

    const lineElement = document.createElement('div')
    const columns = line.split(' ')
    if (columns.length > 5) {
      const columnType = columns[4]
      if (columnType === 'E') {
        lineElement.innerHTML = `<span class="error">${escapeHTML(
          line)}</span>`
      } else if (columnType === 'W') {
        lineElement.innerHTML = `<span class="warning">${escapeHTML(
          line)}</span>`
      } else if (columnType === 'I') {
        lineElement.innerHTML = `<span class="info">${escapeHTML(line)}</span>`
      } else {
        lineElement.textContent = line
      }
    } else {
      lineElement.textContent = line
    }
    logContainer.appendChild(lineElement)
    logContainer.scrollTop = logContainer.scrollHeight
  })
})

function escapeHTML (text) {
  return text.replace(/[&<>"']/g, function (m) {
    return {
      '&': '&amp;', '<': '&lt;', '>': '&gt;',
      '"': '&quot;', '\'': '&#039;',
    }[m]
  })
}
