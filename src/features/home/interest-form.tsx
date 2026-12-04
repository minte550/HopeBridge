import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

type Field = { name: string; label: string; type?: string; options?: string[]; required?: boolean };

export function InterestForm({
  eyebrow,
  title,
  intro,
  steps,
  fields,
  submitLabel,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  steps: string[];
  fields: Field[];
  submitLabel: string;
}) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <main className="page-width form-page">
      <div className="form-intro">
        <span className="section-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
        <ol className="form-steps">
          {steps.map((s, i) => (
            <li key={s}>
              <span className="step-number">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>
      <div className="form-card">
        <p className="form-notice">
          <Info size={16} /> Preview only: registration is not open yet, and nothing you enter is
          saved or sent.
        </p>
        {sent ? (
          <div className="form-done" role="status">
            <CheckCircle2 />
            <h2>Thank you for your interest</h2>
            <p>This preview did not store your details. Registration opens in a later release.</p>
            <Button variant="outline" onClick={() => setSent(false)}>
              Back to form
            </Button>
          </div>
        ) : (
          <form onSubmit={submit}>
            {fields.map((f) => (
              <label key={f.name} className="form-field">
                <span>{f.label}</span>
                {f.options ? (
                  <select name={f.name} required={f.required !== false} defaultValue="">
                    <option value="" disabled>
                      Select…
                    </option>
                    {f.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea name={f.name} rows={4} required={f.required !== false} />
                ) : (
                  <input name={f.name} type={f.type ?? "text"} required={f.required !== false} />
                )}
              </label>
            ))}
            <Button type="submit" className="w-full">
              {submitLabel}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
