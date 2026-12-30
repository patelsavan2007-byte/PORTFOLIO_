import { CourseArt, FashionArt, VideoArt } from "./Illustrations";

const github = "https://github.com/patelsavan2007-byte";
const projects = [
  {
    title: "CHARUSAT Online Course Assistant",
    heading: (
      <>
        Answers, with
        <br />
        <em>context.</em>
      </>
    ),
    category: "01 / Generative AI",
    type: "Featured project",
    summary:
      "I built a course assistant that answers questions about fees, admissions and eligibility across four degree programmes. It searches official pages and five PDFs, then reranks the passages before answering.",
    tools: ["FastAPI", "LangChain", "ChromaDB", "BM25", "FastEmbed"],
    repo: "CHATBOT-OnlineCourse",
    demo: "https://chatbot-online-course.vercel.app/chat",
    color: "lime",
    Art: CourseArt,
  },
  {
    title: "AI Fashion Recommendation System",
    heading: (
      <>
        Style meets
        <br />
        <em>smart.</em>
      </>
    ),
    category: "02 / Computer vision",
    type: "Personal project",
    summary:
      "Upload a photo to find the five closest matches among roughly 44,000 product images. I used ResNet50 to compare styles and MediaPipe pose landmarks to suggest clothing sizes.",
    tools: ["ResNet50", "MediaPipe", "Python", "Cosine similarity"],
    repo: "Fashion-Recommdation-System",
    color: "purple",
    Art: FashionArt,
  },
  {
    title: "AI Video Generator",
    heading: (
      <>
        From words
        <br />
        to <em>motion.</em>
      </>
    ),
    category: "03 / Generative AI",
    type: "Internship project",
    summary:
      "I developed a video generator that turns written prompts into short videos. The React interface lets people enter a prompt and preview their generated clip in one place.",
    tools: ["React", "Generative AI", "Text to video"],
    repo: "AI-Video-Generator",
    color: "orange",
    Art: VideoArt,
  },
];

function Project({ project }) {
  const {
    Art,
    title,
    heading,
    category,
    type,
    summary,
    tools,
    repo,
    demo,
    color,
  } = project;
  return (
    <article className={"project reveal project-" + color} aria-label={title}>
      <div className="project-content">
        <div className="project-meta">
          <span>{category}</span>
          <span>{type}</span>
        </div>
        <h3>{heading}</h3>
        <p className="project-name">{title}</p>
        <p>{summary}</p>
        <div className="tags">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        <div className="project-links">
          {demo && (
            <a
              className="project-link"
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore live demo <span>↗</span>
            </a>
          )}
          <a
            className="project-link"
            href={github + "/" + repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"View " + title + " on GitHub"}
          >
            View code <span>↗</span>
          </a>
        </div>
      </div>
      <Art />
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="section-heading reveal">
          <div>
            <span className="kicker">
              <span>02</span> / SELECTED WORK
            </span>
            <h2>
              Ideas made <em>real</em>
              <span className="period">.</span>
            </h2>
            <p className="subtitle">
              Three projects in language, image search and video generation.
            </p>
          </div>
          <a
            className="inline-arrow heading-link"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub <span>↗</span>
          </a>
        </div>
        {projects.map((project) => (
          <Project project={project} key={project.repo} />
        ))}
      </div>
    </section>
  );
}
