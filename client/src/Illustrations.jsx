export function CourseArt() {
  return (
    <div className="art chat-art" aria-hidden="true">
      <div className="art-top">
        <span>✳ KNOWLEDGE, CONNECTED</span>
        <span>● ● ●</span>
      </div>
      <div className="chat-window">
        <div className="chat-head">
          <div className="chat-icon">✳</div>
          <div>
            <b>Course assistant</b>
            <small>Here to help you explore</small>
          </div>
        </div>
        <div className="bubble user">Which programme is right for me?</div>
        <div className="bubble">
          ✳ &nbsp; Let's find out together.
          <br />
          <small>Searching trusted sources...</small>
        </div>
        <div className="chat-input">Ask me anything &nbsp; ↗</div>
      </div>
      <div className="art-stamp">
        RAG
        <br />
        <span>IN ACTION ↗</span>
      </div>
    </div>
  );
}

export function FashionArt() {
  return (
    <div className="art fashion-art" aria-hidden="true">
      <div className="art-top">
        <span>✳ A DIFFERENT POINT OF VIEW</span>
        <span>● ● ●</span>
      </div>
      <div className="fashion-frame">
        <svg className="fashion-shirt" viewBox="0 0 220 240" fill="none">
          <path
            d="M64 30 91 18c5 20 33 20 38 0l27 12 48 38-25 38-23-13v123H64V93l-23 13-25-38 48-38Z"
            fill="#d4c1ff"
            stroke="#161515"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M91 18c3 12 11 18 19 18s16-6 19-18M64 93V70m92 23V70"
            stroke="#161515"
            strokeWidth="4"
          />
        </svg>
      </div>
      <div className="match-card">
        <small>MATCH FOUND</small>
        <strong>✦ ✦ ✦</strong>
        <span>SIMILARITY SEARCH</span>
      </div>
    </div>
  );
}

export function VideoArt() {
  return (
    <div className="art video-art" aria-hidden="true">
      <div className="art-top">
        <span>✳ IMAGINATION IN MOTION</span>
        <span>● ● ●</span>
      </div>
      <div className="video-window">
        <div className="sun"></div>
        <div className="hill"></div>
        <div className="hill two"></div>
        <div className="play">▶</div>
      </div>
      <div className="prompt-card">
        <small>YOUR PROMPT</small>
        <span>Imagine something new... &nbsp; ✳</span>
      </div>
    </div>
  );
}
