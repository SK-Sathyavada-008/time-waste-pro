// Generic wrapper that loads one of the standalone HTML mini-games
// from /public/embedded-games inside an iframe.
function IframeGame({ src, title }) {
  const resolvedSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  return (
    <iframe
      src={resolvedSrc}
      title={title}
      style={{
        width: '100%',
        height: '100vh',
        border: 'none',
        display: 'block',
      }}
    />
  )
}

export default IframeGame
