import { useState } from "react";
import { responses } from "./data/mockData";
import type { DashboardResponse } from "./types/dashboard";
import DisplayPanel from "./components/DisplayPanel";
import { UI_TEXT } from "./constants/uiText";

function App() {
  const [response, setResponse] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchRandomData = () => {
    setLoading(true);
    setResponse(null);

    setTimeout(() => {
      const random = responses[Math.floor(Math.random() * responses.length)];
      setResponse(random);
      setLoading(false);
    }, 800); // simulate network delay
  };

  return (
    <div className="page">
      <header className="header">
        <h1>{UI_TEXT.dashboardTitle}</h1>
        <p>{UI_TEXT.dashboardSubtitle}</p>
        <button className="primary-btn" onClick={fetchRandomData}>
          {UI_TEXT.buttons.fetchData}
        </button>
      </header>

      <main className="content">
        <DisplayPanel response={response} loading={loading} />
      </main>
    </div>
  );
}

export default App;
