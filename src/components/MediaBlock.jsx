// Reusable media component. In siteContent.js set type to "image" or "youtube".
// Local image example: src: "/media/my-screenshot.png"
// YouTube example: youtubeId: "dQw4w9WgXcQ"
export default function MediaBlock({ item, className = '' }) {
  if (item.type === 'youtube' && item.youtubeId) {
    return <div className={`media-frame ${className}`}><iframe src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}`} title={item.caption || 'Project video'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
  }
  if (item.type === 'image' && item.src) {
    return <div className={`media-frame ${className}`}><img src={item.src} alt={item.alt || item.caption || 'Portfolio media'} /></div>
  }
  return <div className={`media-placeholder ${className}`}><span>MEDIA SLOT</span><p>{item.caption || 'Add an image or video in src/data/siteContent.js'}</p><small>Easy to replace · no layout changes needed</small></div>
}
