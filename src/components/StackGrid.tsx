import { stack } from "@/data/stack";

export default function StackGrid() {
  return (
    <section id="stack" className="section container">
      <h2>Stack y metodología</h2>
      <div className="bento">
        {stack.map((g) => (
          <div key={g.title} className="bento__cell">
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i} className="mono">{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
