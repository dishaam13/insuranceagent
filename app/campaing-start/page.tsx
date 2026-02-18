"use client";

import { useState } from "react";

export default function Home() {

  const BACKEND = "https://innovesis-backend.onrender.com";
  const GEMINI = process.env.NEXT_PUBLIC_GEMINI_KEY;

  const [file, setFile] = useState<File | null>(null);
  const [segments, setSegments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [generatingCluster, setGeneratingCluster] = useState<number | null>(null);
  const [sendingCluster, setSendingCluster] = useState<number | null>(null);
  const [messages, setMessages] = useState<{ [key: number]: string }>({});
  const [statusMessage, setStatusMessage] = useState("");

  // ---------------- CSV Upload ----------------
  const uploadCSV = async () => {
    if (!file) return alert("Upload CSV first");

    setLoading(true);
    setStatusMessage("Processing dataset...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${BACKEND}/execute-campaign`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setSegments(data.segments || []);
      setStatusMessage("Segmentation Complete ✅");
    } catch (err) {
      setStatusMessage("Backend connection error ❌");
    }

    setLoading(false);
  };

  // ---------------- Gemini Generate ----------------
  const generateMessage = async (
    clusterId: number,
    insurance: string
  ) => {
    if (!GEMINI) {
      alert("Gemini key missing");
      return;
    }

    setGeneratingCluster(clusterId);
    setStatusMessage("Generating AI message...");

    const prompt = `
Generate a persuasive WhatsApp marketing message for ${insurance} insurance.
Keep it under 80 words.
Make it emotional and high conversion.
`;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${GEMINI}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await res.json();

      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "AI failed to generate message.";

      setMessages((prev) => ({
        ...prev,
        [clusterId]: text,
      }));

      setStatusMessage("Message Generated ✨");
    } catch {
      setStatusMessage("Gemini error ❌");
    }

    setGeneratingCluster(null);
  };

  // ---------------- Send Campaign ----------------
  const sendCampaign = async (clusterId: number, channel: string) => {
    if (!messages[clusterId]) {
      alert("Generate message first");
      return;
    }

    setSendingCluster(clusterId);
    setStatusMessage("Sending campaign...");

    try {
      const res = await fetch(`${BACKEND}/send-campaign`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cluster_id: clusterId,
          message: messages[clusterId],
          channel: channel,
        }),
      });

      const data = await res.json();

      setStatusMessage(
        `Sent: ${data.messages_sent} | Failed: ${data.failed}`
      );
    } catch {
      setStatusMessage("Send failed ❌");
    }

    setSendingCluster(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-6">
          AI Insurance Marketing Agent
        </h1>

        {/* Upload */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl mb-8">
          <input
            type="file"
            accept=".csv"
            onChange={(e) =>
              setFile(e.target.files ? e.target.files[0] : null)
            }
          />

          <button
            onClick={uploadCSV}
            className="ml-4 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg"
          >
            {loading ? "Processing..." : "Execute Campaign"}
          </button>
        </div>

        {/* Status */}
        {statusMessage && (
          <div className="mb-6 text-yellow-300 font-medium">
            {statusMessage}
          </div>
        )}

        {/* Clusters */}
        <div className="grid md:grid-cols-2 gap-6">
          {segments.map((segment) => (
            <div
              key={segment.cluster_id}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg"
            >
              <h2 className="text-xl font-bold mb-2">
                Cluster {segment.cluster_id}
              </h2>

              <p>Customers: {segment.customer_count}</p>
              <p>Avg Probability: {segment.average_purchase_probability}</p>

              <p className="mt-2">
                🎯 Insurance:
                <span className="text-green-400 ml-2">
                  {segment.insurance_type}
                </span>
              </p>

              <p>
                📲 Channel:
                <span className="text-blue-400 ml-2">
                  {segment.recommended_channel}
                </span>
              </p>

              {/* Preview */}
              <div className="mt-3 text-sm bg-black/40 p-3 rounded-lg">
                <p className="font-semibold mb-2">Preview Customers:</p>
                {segment.customers_preview?.map((c: any, i: number) => (
                  <p key={i}>
                    {c.name} ({c.phone_number})
                  </p>
                ))}
              </div>

              {/* Message */}
              <textarea
                value={messages[segment.cluster_id] || ""}
                onChange={(e) =>
                  setMessages((prev) => ({
                    ...prev,
                    [segment.cluster_id]: e.target.value,
                  }))
                }
                className="w-full mt-4 p-2 text-black rounded-lg"
                rows={4}
              />

              <div className="flex gap-3 mt-3">
                <button
                  onClick={() =>
                    generateMessage(
                      segment.cluster_id,
                      segment.insurance_type
                    )
                  }
                  className="bg-purple-500 px-4 py-2 rounded-lg"
                >
                  {generatingCluster === segment.cluster_id
                    ? "Generating..."
                    : "Generate AI Message"}
                </button>

                <button
                  onClick={() =>
                    sendCampaign(
                      segment.cluster_id,
                      segment.recommended_channel
                    )
                  }
                  className="bg-green-500 px-4 py-2 rounded-lg"
                >
                  {sendingCluster === segment.cluster_id
                    ? "Sending..."
                    : "Send Campaign"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
