import { builds } from "../data/yugioh-deck-recipes";
import { matchup, rivals } from "./openings";

function field(value: string | number) {
  if (typeof value === "number") return (value * 100).toFixed(3);
  // Keep names like @Ignister as text in spreadsheet readers.
  const text = /^[=+@-]/.test(value) ? "'" + value : value;
  return '"' + text.replaceAll('"', '""') + '"';
}

export function openingReport() {
  const rows = [
    "Build,Preferred order,Opponent,Format,Your order,Opening access %,Opposing threat %,Start with answer %,Exposed start %,Threat,Answers counted,Opening patterns (OR between groups)",
  ];
  for (const deck of builds) for (const opponent of rivals) for (const first of [true, false]) {
    const result = matchup(deck, opponent, first);
    rows.push([
      deck.name, deck.prefer, opponent.name, opponent.sources ? "Challenge" : "2020 ranked build",
      first ? "First" : "Second", result.access, result.threat, result.answered, result.exposed,
      opponent.threat, result.answers.join(" / "), deck.routes.map(r => r.join(" + ")).join(" OR "),
    ].map(field).join(","));
  }
  return rows.join("\r\n");
}

export function downloadReport() {
  const blob = new Blob(["\uFEFF", openingReport()], {type: "text/csv;charset=utf-8"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Link-Evolution-openings.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
