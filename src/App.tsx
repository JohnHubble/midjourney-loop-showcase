import './App.css'
import { SmartVideo } from './components/SmartVideo'
import { featuredVideo, posterFor, sourceFor, videos } from './data/videos'

const useCases = [
  {
    label: 'Hero Atmosphere',
    title: 'Replace the stock image with a living still.',
    body: 'A five-second loop gives a landing page presence without needing a heavy narrative video.',
    video: videos[0],
  },
  {
    label: 'Interface Surface',
    title: 'Let product UI inherit mood without decoration.',
    body: 'Low-motion backgrounds can sit behind glassy tools, onboarding panels, or status surfaces.',
    video: videos[7],
  },
  {
    label: 'Editorial Texture',
    title: 'Treat loops like moving photography.',
    body: 'Quiet clips give articles, case studies, and design essays a cinematic pause between sections.',
    video: videos[8],
  },
  {
    label: 'Motion Identity',
    title: 'Build a repeatable visual language from motifs.',
    body: 'Steam, rain, reeds, smoke, and shadow become a small system for brand transitions and reels.',
    video: videos[13],
  },
]

const caseStudies = [
  {
    eyebrow: 'Wellness / Ritual',
    title: 'Smoke loops make a page breathe.',
    body: 'Use the incense studies as slow hero plates, product atmospheres, or transitions between scent notes.',
    videos: videos.filter((video) => video.motif.includes('smoke')).slice(0, 3),
  },
  {
    eyebrow: 'Nature / Texture',
    title: 'Foliage and water carry motion with almost no interface cost.',
    body: 'The fern, reeds, and bamboo pieces work best as masked backgrounds behind concise typography.',
    videos: [videos[5], videos[7], videos[8]],
  },
  {
    eyebrow: 'Everyday Objects',
    title: 'Small domestic signals turn utility into feeling.',
    body: 'The rice cooker, radio, and train seat show how mundane objects can anchor a whole visual system.',
    videos: [videos[0], videos[2], videos[3]],
  },
]

function App() {
  return (
    <main>
      <section className="hero-section" aria-label="Midjourney Loop Showcase">
        <SmartVideo
          className="hero-video"
          src={sourceFor(featuredVideo)}
          poster={posterFor(featuredVideo)}
          label={featuredVideo.title}
          eager
        />
        <div className="hero-shade" />
        <header className="site-header">
          <a href="#top" className="brand-mark">
            Loop Studies
          </a>
          <nav aria-label="Primary navigation">
            <a href="#uses">Uses</a>
            <a href="#wall">Wall</a>
            <a href="#source">Source</a>
          </nav>
        </header>
        <div className="hero-content" id="top">
          <p className="kicker">Midjourney liked videos / April 24-25, 2026</p>
          <h1>Midjourney Loop Showcase</h1>
          <p className="hero-copy">
            Fourteen quiet motion studies for cinematic web design, ambient product surfaces, and short-form
            visual identity.
          </p>
          <div className="hero-actions">
            <a href="#wall">View the loops</a>
            <a href="#uses" className="secondary-action">
              Design uses
            </a>
          </div>
        </div>
      </section>

      <section className="intro-band" aria-label="Project summary">
        <p>
          The set is built from low-motion Midjourney loops: locked compositions, one dominant motion source,
          and enough atmosphere to carry a page without stealing attention from the message.
        </p>
        <dl>
          <div>
            <dt>14</dt>
            <dd>selected loops</dd>
          </div>
          <div>
            <dt>5s</dt>
            <dd>average duration</dd>
          </div>
          <div>
            <dt>16:9</dt>
            <dd>web-ready plates</dd>
          </div>
        </dl>
      </section>

      <section className="uses-section" id="uses">
        <div className="section-heading">
          <p className="kicker">Use in web design</p>
          <h2>Loops as design material, not decoration.</h2>
        </div>
        <div className="use-grid">
          {useCases.map((item) => (
            <article className="use-panel" key={item.label}>
              <SmartVideo
                className="panel-video"
                src={sourceFor(item.video)}
                poster={posterFor(item.video)}
                label={item.video.title}
              />
              <div>
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="loop-wall-section" id="wall">
        <div className="section-heading">
          <p className="kicker">Interactive loop wall</p>
          <h2>Hover or focus a study to read its design role.</h2>
        </div>
        <div className="loop-wall">
          {videos.map((video, index) => (
            <article className="loop-card" key={video.id} tabIndex={0}>
              <SmartVideo
                className="loop-video"
                src={sourceFor(video)}
                poster={posterFor(video)}
                label={video.title}
              />
              <div className="loop-meta">
                <span>{String(index + 1).padStart(2, '0')} / {video.dateGroup}</span>
                <h3>{video.title}</h3>
                <p>{video.useCase}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section" aria-label="Case studies">
        {caseStudies.map((study) => (
          <article className="case-strip" key={study.eyebrow}>
            <div className="case-copy">
              <p className="kicker">{study.eyebrow}</p>
              <h2>{study.title}</h2>
              <p>{study.body}</p>
            </div>
            <div className="case-media" aria-label={`${study.eyebrow} examples`}>
              {study.videos.map((video) => (
                <SmartVideo
                  key={video.id}
                  className="case-video"
                  src={sourceFor(video)}
                  poster={posterFor(video)}
                  label={video.title}
                />
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="source-section" id="source">
        <div>
          <p className="kicker">Source and deployment</p>
          <h2>Published as a static GitHub Pages portfolio.</h2>
        </div>
        <p>
          Built from local Midjourney liked-video exports only. The repository ships the React site, the MP4
          loops, generated poster frames, and a Pages workflow that publishes the static build.
        </p>
        <a href="https://github.com/JohnHubble/midjourney-loop-showcase">Open the GitHub repository</a>
      </section>
    </main>
  )
}

export default App
