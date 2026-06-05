import React from 'react';
import { Metadata } from 'next';
import YamlWorkspace from '@/components/YamlWorkspace';
import { 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Free Online YAML Validator - Syntax Checker & Linter",
  description: "Verify and debug your YAML code syntax instantly. Highlights syntax errors, line numbers, and column offsets. 100% secure client-side checks.",
};

export default function YamlValidatorPage() {
  return (
    <main className="container animate-fade-in" style={{ minHeight: '100vh', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', margin: '2.5rem 0 1.5rem 0' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          Online YAML Validator & Linter
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto' }}>
          Check your YAML configurations for syntax validity in real-time. Identify parsing errors, 
          incorrect indentation, and invalid formatting immediately.
        </p>
      </div>

      {/* Monetization Ready: Top Ad Banner */}
      <div className="ad-banner-top">
        <span>Advertiser Area - Responsive Top Banner (728x90)</span>
      </div>

      {/* Workspace Preconfigured to Validate */}
      <div className="glass-card" style={{ overflow: 'hidden', marginBottom: '3rem' }}>
        <YamlWorkspace initialMode="validate" />
      </div>

      {/* SEO Section */}
      <section className="seo-section">
        <div className="seo-layout">
          
          <article className="seo-content">
            <h2>Why Use an Online YAML Validator?</h2>
            <p>
              YAML is an indent-sensitive format, meaning that a single mismatch in spaces will render a file completely unparseable. Traditional text editors do not always show whitespace inconsistencies, leading to mysterious failures during deployments. 
            </p>
            <p>
              An online YAML validator acts as a quality gate. By validating configurations inside your browser, you catch errors before committing files to Git or pushing changes to staging environments. Best of all, because this parser executes client-side, your API keys and configuration settings are never exposed online.
            </p>

            <h2>How the YAML Syntax Checker Works</h2>
            <p>
              Our validator utilizes a highly accurate AST parser that matches the official YAML 1.2 specification:
            </p>
            <ol>
              <li><strong>Real-time Linting:</strong> The editor reads your keystrokes and runs syntax validations on every change, avoiding lag.</li>
              <li><strong>Error Line Highlighting:</strong> If a syntax violation is found, it squiggles the offending line red and details the line and column offset in the report.</li>
              <li><strong>One-Click Debugging:</strong> If you spot an error, simply adjust the indentations, and the indicator will turn green as soon as the syntax is corrected.</li>
            </ol>

            <h2>Standard YAML Validation Rules</h2>
            <p>
              Keep these rules in mind to write valid YAML files:
            </p>
            <ul>
              <li><strong>Indent with Spaces:</strong> Standard YAML configurations use 2 spaces per indentation level. Do not mix 2 and 4 spaces in parent-child trees.</li>
              <li><strong>Document Boundaries:</strong> If combining multiple documents in a single file, separate them using three dashes (<code>---</code>) at the start and three dots (<code>...</code>) at the end.</li>
              <li><strong>Key Spacing:</strong> Always leave a space after a colon. Writing <code>port:8080</code> will throw an error; instead, write <code>port: 8080</code>.</li>
              <li><strong>List Indicators:</strong> Bullet points representing items in an array must use a hyphen followed by a space (e.g., <code>- item</code>).</li>
            </ul>

            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h3 className="faq-question">How does a YAML linter find bugs?</h3>
                <p className="faq-answer">
                  A YAML linter parses the document text into an Abstract Syntax Tree (AST). During parsing, it checks if structural rules (like indentation nesting, quote escaping, and key uniqueness) are respected. If any token breaks these syntax bounds, parsing halts and returns an error token.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Why does Kubernetes require valid YAML?</h3>
                <p className="faq-answer">
                  Kubernetes uses YAML manifest files to define desired resource states (Pods, Deployments, Services). When you run <code>kubectl apply</code>, the YAML is parsed and converted to JSON requests sent to the Kubernetes API. If the manifest has syntax issues, the API controller rejects it, halting deployments.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Are there size limits on validation?</h3>
                <p className="faq-answer">
                  No. Because our checker runs entirely client-side, it is bounded only by your browser memory. You can validate files containing thousands of lines instantly.
                </p>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside>
            <div className="ad-sidebar">
              <span>Sidebar Ad Placement (300x250)</span>
            </div>

            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Useful Links
            </h3>
            
            <div className="glass-card affiliate-card" style={{ marginBottom: '1.25rem' }}>
              <div>
                <h4 className="affiliate-title">YAML to JSON</h4>
                <p className="affiliate-desc">Already validated your config? Convert it directly to JSON for API integration.</p>
              </div>
              <a href="/yaml-to-json" className="affiliate-link">
                Go to Converter <ArrowRight size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ marginBottom: '1.25rem' }}>
              <div>
                <h4 className="affiliate-title">YAML Formatter</h4>
                <p className="affiliate-desc">Align indentation and beautify messy configuration layouts instantly.</p>
              </div>
              <a href="/yaml-formatter" className="affiliate-link">
                Go to Formatter <ArrowRight size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <ShieldCheck size={18} className="pulse-glow" style={{ color: 'var(--accent-primary)' }} />
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>100% Client-Side</h4>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Your code never touches any server. All linting processes run locally within your browser tab.
              </p>
            </div>
          </aside>

        </div>
      </section>
    </main>
  );
}
export type { Metadata };
