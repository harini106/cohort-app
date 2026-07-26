import React from "react";
import CohortDetails from "./CohortDetails";

function App() {
  return (
    <div>
      <CohortDetails
        name="React Basics"
        startedOn="01-Jul-2026"
        status="Ongoing"
        coach="John"
        trainer="David"
      />

      <CohortDetails
        name="Java Full Stack"
        startedOn="15-Jun-2026"
        status="Completed"
        coach="Peter"
        trainer="James"
      />
    </div>
  );
}

export default App;
