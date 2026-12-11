import { ArrowUpRight } from "lucide-react";

const models = ["Face swap", "Object swap", "Lip sync"];

export default function Neoclip() {
  return (
    <article className="project">
      <div className="stage stage-neoclip" aria-hidden="true">
        <ol className="voice-pipeline">{models.map((step) => <li key={step}>{step}</li>)}</ol>
      </div>
      <div className="project-copy"><p className="eyebrow">AI video generation</p><h3>Neoclip</h3>
        <p>B2B short video generation. Wrote inference for custom workflows using face swap, object swap and lip sync models, and deployed them as Docker images on Baseten.</p>
        <div className="project-actions"><a className="text-link" href="https://neoclip.studio">Website <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>
    </article>
  );
}
