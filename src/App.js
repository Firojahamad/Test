import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("https://chatbot-1-ekqp.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: message,
          user_id: "ahamadfiroz157@gmail.com",
        }),
      });

      if (!res.ok) throw new Error(`Server Error: ${res.status}`);
      const data = await res.json();
      setResponse(data.response || JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      setResponse("❌ Failed to get response. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", color: "#007bff" }}>Varion Python Advisor Chatbot</h1>

      <textarea
        placeholder="Type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "10px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={sendMessage}
        disabled={loading}
        style={{
          backgroundColor: loading ? "#6c757d" : "#007bff",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          width: "100%",
          fontSize: "16px",
        }}
      >
        {loading ? "Sending..." : "Send Message"}
      </button>

      <div
        style={{
          marginTop: "20px",
          backgroundColor: "#f8f9fa",
          padding: "15px",
          borderRadius: "8px",
          border: "1px solid #ddd",
          whiteSpace: "pre-wrap",
        }}
      >
        <h3>Response:</h3>
        {response ? <p>{response}</p> : <p style={{ color: "#888" }}>No response yet...</p>}
      </div>
    </div>
  );
}

export default App;
