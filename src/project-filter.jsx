import { useState } from "react";
import { createRoot } from "react-dom/client";

const paths = [
  {
    id: "product",
    category: "Product",
    project: "Project A",
    title: "Product management case study",
    description:
      "Use the T-shirt brand project to examine its audience, competitors, purpose, branding, user experience, feedback, and revisions. Distinguish completed work from proposed testing.",
  },
  {
    id: "business",
    category: "Business",
    project: "Project B",
    title: "Startup & business analysis",
    description:
      "Analyze a real business's problem, customers, product, revenue model, competitors, technology, risks, and possible improvements using sourced facts and separate analysis.",
  },
  {
    id: "technology",
    category: "Technology",
    project: "Project C",
    title: "Technology & market research",
    description:
      "Research how a technology or digital trend affects businesses and consumers. Pair evidence with observations and a conclusion about possible product or business decisions.",
  },
];

const filters = ["All", "Product", "Business", "Technology"];

function ProjectPathFilter() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visiblePaths =
    activeFilter === "All"
      ? paths
      : paths.filter((path) => path.category === activeFilter);

  return (
    <>
      <div className="path-filter-controls" role="group" aria-label="Filter project paths">
        {filters.map((filter) => (
          <button
            key={filter}
            className="path-filter-button"
            type="button"
            aria-pressed={activeFilter === filter}
            aria-controls="project-path-results"
            onClick={() => setActiveFilter(filter)}
          >
            {filter === "All" ? "All paths" : filter}
          </button>
        ))}
      </div>
      <p className="filter-result-count" role="status" aria-live="polite">
        Showing {visiblePaths.length} of {paths.length} project paths
        {activeFilter === "All" ? "." : ` in ${activeFilter}.`}
      </p>
      <div id="project-path-results" className="role-grid path-filter-results">
        {visiblePaths.map((path) => (
          <article className="role-card" key={path.id}>
            <div className="card-topline">
              <span className="role-label">Proposed · {path.project}</span>
              <span className="path-category">{path.category}</span>
            </div>
            <h3>{path.title}</h3>
            <p>{path.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}

const filterRoot = document.getElementById("project-path-filter");

if (filterRoot) {
  createRoot(filterRoot).render(<ProjectPathFilter />);
}
