"use client";

import { useMemo, useState } from "react";
import type { EvaluationInput } from "@/lib/evaluator";
import { evaluateListing } from "@/lib/evaluator";

const initialInput: EvaluationInput = {
  printLine: "",
  isbn: "",
  printer: "",
  authorName: "",
  awardMention: null,
  notes: ""
};

export default function HomePage() {
  const [form, setForm] = useState<EvaluationInput>(initialInput);

  const evaluation = useMemo(() => evaluateListing(form), [form]);

  const handleInput =
    (field: keyof EvaluationInput) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setForm((prev) => ({
        ...prev,
        [field]: value
      }));
    };

  return (
    <main>
      <section className="grid" style={{ gap: 28 }}>
        <header>
          <span className="tag secondary">Bloomsbury 1997 – Contrôle express</span>
          <h1>Expert bibliophile · Vérificateur de premier tirage</h1>
          <p>
            Renseignez chaque champ à partir des photos eBay. L&apos;assistant compare vos observations avec la
            configuration exacte du premier tirage britannique relié (Bloomsbury, juin 1997, Clays Ltd).
          </p>
        </header>

        <section className="grid" style={{ gap: 24 }}>
          <h2>Analyse guidée</h2>
          <div className="two-col">
            <div className="grid">
              <label htmlFor="printLine">Ligne de chiffres (copyright)</label>
              <input
                id="printLine"
                placeholder="Ex. 10 9 8 7 6 5 4 3 2 1"
                value={form.printLine}
                onChange={handleInput("printLine")}
              />
            </div>

            <div className="grid">
              <label htmlFor="isbn">ISBN complet &amp; mention d&apos;éditeur</label>
              <input
                id="isbn"
                placeholder="Ex. ISBN 0 7475 3269 9"
                value={form.isbn}
                onChange={handleInput("isbn")}
              />
            </div>
          </div>

          <div className="two-col">
            <div className="grid">
              <label htmlFor="printer">Lieu d&apos;impression exact</label>
              <input
                id="printer"
                placeholder="Ex. Printed and bound in Great Britain by Clays Ltd"
                value={form.printer}
                onChange={handleInput("printer")}
              />
            </div>

            <div className="grid">
              <label htmlFor="authorName">Nom de l&apos;auteur (page de copyright)</label>
              <input
                id="authorName"
                placeholder="Ex. Joanne Rowling"
                value={form.authorName}
                onChange={handleInput("authorName")}
              />
            </div>
          </div>

          <div className="two-col">
            <div className="grid">
              <label>Rosette Smarties sur la couverture ?</label>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className={`secondary ${form.awardMention === false ? "primary" : ""}`}
                  onClick={() => setForm((prev) => ({ ...prev, awardMention: false }))}
                >
                  Aucune rosette
                </button>
                <button
                  type="button"
                  className={`secondary ${form.awardMention === true ? "primary" : ""}`}
                  onClick={() => setForm((prev) => ({ ...prev, awardMention: true }))}
                >
                  Mention présente
                </button>
                <button
                  type="button"
                  className={`secondary ${form.awardMention === null ? "primary" : ""}`}
                  onClick={() => setForm((prev) => ({ ...prev, awardMention: null }))}
                >
                  Inconnu
                </button>
              </div>
            </div>

            <div className="grid">
              <label htmlFor="notes">Notes / anomalies repérées</label>
              <textarea
                id="notes"
                placeholder="Ex. Tampon d'ex-library, jaquette abîmée, signature, etc."
                value={form.notes}
                onChange={handleInput("notes")}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button type="button" className="primary" onClick={() => setForm(initialInput)}>
              Réinitialiser
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() =>
                setForm({
                  printLine: "10 9 8 7 6 5 4 3 2 1",
                  isbn: "0 7475 3269 9",
                  printer: "Printed and bound in Great Britain by Clays Ltd",
                  authorName: "Joanne Rowling",
                  awardMention: false,
                  notes: "Exemple conforme"
                })
              }
            >
              Charger l&apos;exemple parfait
            </button>
          </div>
        </section>

        <section className={`result-card ${evaluation.isAuthenticFirstPrint ? "pass" : ""} ${evaluation.reasons.some((r) => r.status === "fail") ? "fail" : ""}`}>
          <h2>{evaluation.isAuthenticFirstPrint ? "Alerte : tirage Bloomsbury confirmé" : "Diagnostic provisoire"}</h2>
          <p className="insight">{evaluation.confidenceNote}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
            <span className={`tag ${evaluation.isAuthenticFirstPrint ? "pass" : evaluation.reasons.some((r) => r.status === "fail") ? "fail" : "secondary"}`}>
              {evaluation.isAuthenticFirstPrint
                ? "Premier tirage authentique"
                : evaluation.reasons.some((r) => r.status === "fail")
                ? "Vigilance requise"
                : "Incomplet"}
            </span>
            <strong>Estimation : {evaluation.estimatedValue}</strong>
          </div>

          <ul className="criteria-list" style={{ marginTop: 24 }}>
            {evaluation.reasons.map((criterion) => (
              <li key={criterion.key}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                  <strong>{criterion.label}</strong>
                  <span className={`tag ${criterion.status === "pass" ? "pass" : criterion.status === "fail" ? "fail" : "secondary"}`}>
                    {criterion.status === "pass" ? "Conforme" : criterion.status === "fail" ? "Non conforme" : "À vérifier"}
                  </span>
                </div>
                <span>Attendu : {criterion.expected}</span>
                <span>Observation : {criterion.observation}</span>
                <small className="insight">{criterion.guidance}</small>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Checklist terrain</h2>
          <div className="grid">
            <p>
              Priorité aux gros plans nets : page de copyright, verso de page de titre, 4ème de couverture. Vérifiez
              également :
            </p>
            <ul className="criteria-list">
              <li>
                <strong>Défauts matériels</strong>
                <span>
                  Coins arrondis, jaunissement, jaquette manquante font chuter la cote de 40 % à 80 %. Mentionnez-les
                  dans vos notes ci-dessus.
                </span>
              </li>
              <li>
                <strong>Signature</strong>
                <span>
                  Les signatures « Joanne Rowling » pré-1998 sont rarissimes et doivent être authentifiées (preuve
                  d&apos;accompagnement indispensable).
                </span>
              </li>
              <li>
                <strong>Provenance</strong>
                <span>
                  Recoupes avec l&apos;historique vendeur : un libraire spécialisé augmente la probabilité que
                  l&apos;exemplaire soit correct.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <footer className="footer-note">
          Outil de présélection — toujours exiger des photos haute résolution et, pour un achat important, solliciter un
          rapport de condition professionnel.
        </footer>
      </section>
    </main>
  );
}
