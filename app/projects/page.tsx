const projects = [
  "Dual-TSST P300 EEG Classifier",
  "ECU Config Verification App",
  "PRINT2LEARN Storefront",
  "Finance Planner",
];

export default function ProjectsPage() {
  return (
    <main>
      <h1>Dự án</h1>
      <ul>
        {projects.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </main>
  );
}