const stages = [
  {
    number: "01",
    title: "Fetch and display todos",
    description:
      "Load todos from the JSONPlaceholder API and show the results on the page.",
    requirements: [
      "Fetch data from https://jsonplaceholder.typicode.com/todos",
      "Display each todo's title and whether it is complete",
      "Show a useful loading state while the request is in progress",
      "Handle request errors in a user-friendly way",
    ],
  },
  {
    number: "02",
    title: "Filter by status",
    description:
      "Add a control that lets the user choose which todos to see.",
    requirements: [
      "Provide All, Completed, and Incomplete options",
      "Update the visible todos when the selected status changes",
      "Keep the original fetched list unchanged when filtering",
    ],
  },
];

const stretchGoals = [
  "Add a text search that matches todo titles.",
  "Sort todos alphabetically or by completion status.",
  "Add pagination or a show-more control for the full list.",
  "Write a few tests for fetching, filtering, and error states.",
];

function App() {
  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">FRONTEND INTERVIEW · REACT</p>
        <h1>Todo list exercise</h1>
        <p className="intro">
          Build a small React app that loads todos from a public API and lets
          people filter them by completion status.
        </p>
        <div className="time-note">
          <span className="time-dot" aria-hidden="true" />
          Suggested time: 30 minutes
        </div>
      </header>

      <section className="task-card" aria-labelledby="task-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR CHALLENGE</p>
            <h2 id="task-title">What to build</h2>
          </div>
          <span className="stage-count">2 stages</span>
        </div>

        <div className="stages">
          {stages.map((stage) => (
            <article className="stage" key={stage.number}>
              <span className="stage-number">{stage.number}</span>
              <div className="stage-content">
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <ul>
                  {stage.requirements.map((requirement) => (
                    <li key={requirement}>{requirement}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="details-grid" aria-label="Exercise details">
        <article className="detail-card">
          <p className="eyebrow">DATA SOURCE</p>
          <h2>JSONPlaceholder</h2>
          <p>Use the todos endpoint as your source of data:</p>
          <a
            className="api-link"
            href="https://jsonplaceholder.typicode.com/todos"
            target="_blank"
            rel="noreferrer"
          >
            jsonplaceholder.typicode.com/todos
            <span aria-hidden="true"> ↗</span>
          </a>
          <p className="hint">
            Each todo includes an <code>id</code>, <code>title</code>, and{" "}
            <code>completed</code> boolean.
          </p>
        </article>

        <article className="detail-card stretch-card">
          <p className="eyebrow">IF YOU HAVE EXTRA TIME</p>
          <h2>Stretch goals</h2>
          <ul>
            {stretchGoals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </article>
      </section>

      <footer>
        Focus on clear component structure, readable code, and a thoughtful
        user experience. You can use any approach or libraries you prefer.
      </footer>
    </main>
  );
}

export default App;
