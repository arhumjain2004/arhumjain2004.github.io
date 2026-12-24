import type { SkillGroups } from "./data";
import type { LucideIcon } from "lucide-react";
import {
  Database,
  Network,
  ShieldCheck,
  BrainCircuit,
  MessagesSquare,
  BookOpenText,
  Languages,
  Blocks,
  Waypoints,
  Search,
  Terminal,
  Workflow,
  Boxes,
  Server,
  Monitor,
  Globe,
  CodeXml,
} from "lucide-react";
import { logos } from "./logos";

// Use the standard mark color unless it lacks contrast on the card.
const variants: Record<string, (string | null)[]> = {
  "C++": [null, "#69baff"],
  JavaScript: ["#906900"],
  Python: [null, "#75b9f2"],
  "React.js": ["#007b99"],
  CSS3: [null, "#bf96ff"],
  "Tailwind CSS": ["#007d93"],
  "Node.js": ["#448334"],
  MongoDB: ["#23823d"],
  MySQL: [null, "#74bce5"],
  Qdrant: [null, "#ff617f"],
  "Hugging Face Transformers": ["#916900"],
  Postman: ["#cf481d"],
};
const concepts: Record<string, LucideIcon> = {
  SQL: Database,
  "RESTful APIs": Network,
  "Role-Based Access Control": ShieldCheck,
  "Generative AI": BrainCircuit,
  "Large Language Models": MessagesSquare,
  "Retrieval-Augmented Generation": BookOpenText,
  NLP: Languages,
  BERT: Blocks,
  "Vector Embeddings": Waypoints,
  "Semantic Search": Search,
  "Prompt Engineering": Terminal,
  "Data Structures & Algorithms": Workflow,
  "Object-Oriented Programming": Boxes,
  "Database Management Systems": Server,
  "Operating Systems": Monitor,
  "Computer Networks": Globe,
};
export default function Skills({ items }: { items: SkillGroups }) {
  return (
    <div className="skills">
      {Object.entries(items).map(([group, list]) => (
        <article className="card skill" key={group}>
          <h3>{group}</h3>
          <ul>
            {list.map((name) => {
              const logo = logos[name],
                Icon = concepts[name] || CodeXml;
              return (
                <li key={name}>
                  {logo ? (
                    <svg
                      className="logo"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={
                        {
                          "--mark": variants[name]?.[0] || logo.color,
                          "--night":
                            variants[name]?.[1] ||
                            (/^#(000000|181717|0A0A0A)$/.test(logo.color)
                              ? "var(--ink)"
                              : logo.color),
                        } as React.CSSProperties
                      }
                    >
                      <path d={logo.path} />
                    </svg>
                  ) : (
                    <Icon size={20} />
                  )}
                  {name}
                </li>
              );
            })}
          </ul>
        </article>
      ))}
    </div>
  );
}
