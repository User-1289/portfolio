import { ArrowUpRight } from "lucide-react";

const repo = "https://github.com/User-1289/voice-convo-ai-app";
const pipeline = ["Mic audio", "Go WebSocket server", "Speech-to-text", "LLM + tools + memory", "Streamed speech"];

export default function VoiceAgent() {
  return (
    <article className="project">
      <div className="stage stage-voice" aria-hidden="true">
        <ol className="voice-pipeline">{pipeline.map((step) => <li key={step}>{step}</li>)}</ol>
      </div>
      <div className="project-copy"><p className="eyebrow">Real-time voice AI</p><h3>Voice assistant</h3>
        <p>I built a voice assistant you can talk to and interrupt mid-sentence. A Go backend streams audio over WebSockets, runs speech recognition, the model, and speech synthesis concurrently in goroutines, and cancels a reply the moment you start talking.</p>
        <p>It retrieves long-term memories from Supermemory to ground each reply, and uses connectors like Gmail and Google Calendar through Composio to take actions for you.</p>
        <p className="result">Go · WebSockets · RAG memory · Gmail and Calendar tools · React Native client</p>
        <div className="project-actions"><a className="text-link" href={repo}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>
    </article>
  );
}
