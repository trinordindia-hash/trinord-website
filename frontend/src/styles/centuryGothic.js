// Only bundle licensed webfonts present at build time. Missing files cause no requests.
const files = import.meta.glob('../assets/fonts/century-gothic-{regular,bold}.woff2', {
  eager: true,
  query: '?url',
  import: 'default',
})

for (const [path, url] of Object.entries(files)) {
  const bold = path.endsWith('-bold.woff2')
  const local = bold
    ? 'local("Century Gothic Bold"), local("CenturyGothic-Bold")'
    : 'local("Century Gothic"), local("CenturyGothic")'
  document.fonts.add(new FontFace('Century Gothic', `${local}, url("${url}") format("woff2")`, {
    weight: bold ? '700' : '400',
    display: 'swap',
  }))
}
