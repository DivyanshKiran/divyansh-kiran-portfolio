import BrollGallery from '../components/BrollGallery'

export default function Playground() {
  return (
    <main className="playground-page">
      <BrollGallery
        eyebrow="THE OTHER 50% / 04"
        title={<>THE PLAYGROUND<span>.</span></>}
        description="Not everything needs a roadmap. A moving moodboard of the places, frames, experiments and little side quests that keep me curious."
      />
    </main>
  )
}
