// Generic wrapper that loads one of the standalone HTML mini-games
// from /public/embedded-games inside an iframe.
function IframeGame({ src, title }) {
  return (
    <iframe
      src={src}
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
