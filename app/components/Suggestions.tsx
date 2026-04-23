import { useEffect, useState } from "react";
import { getATSFeedback } from "~/lib/aiSuggestions";

const Suggestions = ({ resumeText, role }: { resumeText: string; role: string }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!resumeText || !role) {
  console.log("Missing data but still trying...");
}

      const result = await getATSFeedback(resumeText, role);
      console.log("AI RESULT:", result);

      setData(result);
    };

    fetchSuggestions();
  }, [resumeText, role]);

  if (!data) return <p>Loading suggestions...</p>;

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h2 className="text-xl font-bold">AI Suggestions</h2>

      <div className="mt-3">
        <h3 className="font-semibold">❌ Missing Keywords</h3>
        <ul>
          {data.missing_keywords?.map((item: string, i: number) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-3">
        <h3 className="font-semibold">⚠️ Mistakes</h3>
        <ul>
          {data.mistakes?.map((item: string, i: number) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-3">
        <h3 className="font-semibold">💡 Suggestions</h3>
        <ul>
          {data.suggestions?.map((item: string, i: number) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Suggestions;