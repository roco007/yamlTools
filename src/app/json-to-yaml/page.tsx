import React from 'react';
import { Metadata } from 'next';
import YamlWorkspace from '@/components/YamlWorkspace';
import { 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: "JSON to YAML Converter - Free Online Tool",
  description: "Convert JSON strings to clean YAML documents instantly. Free, fast, and secure client-side converter with comment-free clean configurations.",
};

export default function JsonToYamlPage() {
  return (
    <main className="container animate-fade-in" style={{ minHeight: '100vh', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', margin: '2.5rem 0 1.5rem 0' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          Convert JSON to YAML Online
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto' }}>
          Convert verbose JSON objects into clean, readable YAML documents instantly. 
          All serialization occurs locally in your browser for absolute data security.
        </p>
      </div>

      {/* Monetization Ready: Top Ad Banner */}
      <div className="ad-banner-top">
        <span>Advertiser Area - Responsive Top Banner (728x90)</span>
      </div>

      {/* Workspace Preconfigured to JSON to YAML */}
      <div className="glass-card" style={{ overflow: 'hidden', marginBottom: '3rem' }}>
        <YamlWorkspace initialMode="json-to-yaml" />
      </div>

      {/* SEO Section */}
      <section className="seo-section">
        <div className="seo-layout">
          
          <article className="seo-content">
            <h2>Why Convert JSON to YAML?</h2>
            <p>
              JSON is a highly structured data serialization format that excels at machine-to-machine communications. However, its heavy use of curly braces, double quotes, and square brackets makes it challenging to write and edit manually. This complexity makes it prone to syntax mistakes, especially in large application config blocks.
            </p>
            <p>
              YAML simplifies configuration hierarchies by swapping braces and brackets for clean, whitespace-sensitive indentations. By converting JSON configurations (like server variables, app preferences, or package settings) into YAML, you create configs that are significantly easier for operations teams to read, edit, and review in code repositories.
            </p>

            <h2>Transforming JSON Keys into YAML Trees</h2>
            <p>
              Our conversion tool translates JSON inputs into YAML nodes following these formatting rules:
            </p>
            <ul>
              <li><strong>JSON Objects:</strong> Objects marked with <code>{"{"} ... {"}"}</code> translate to key-value maps with indented children (no brackets needed).</li>
              <li><strong>JSON Arrays:</strong> Lists marked with <code>[ ... ]</code> are formatted as hyphen-prefixed list blocks (<code>- value</code>).</li>
              <li><strong>JSON Strings:</strong> Standard strings are written without quotes in YAML unless they contain special characters (like colons or brackets) that require quoting.</li>
              <li><strong>Tab Conversion:</strong> Because JSON files use tab characters or custom space widths, our converter automatically reformats the YAML output to your selected tab size (2 or 4 spaces).</li>
            </ul>

            <h2>Benefits of YAML for Devops & Configuration</h2>
            <p>
              Many modern systems—such as Kubernetes, Docker, and CI/CD engines like GitHub Actions and GitLab CI—mandate YAML over JSON because:
            </p>
            <ul>
              <li><strong>Reduces visual clutter:</strong> Removing brackets, commas, and quotes cuts file length and makes structures clear at a glance.</li>
              <li><strong>Supports Documentation:</strong> Unlike JSON, YAML supports inline comment blocks, which are essential for documenting deployment parameters.</li>
              <li><strong>Supports Complex Types:</strong> YAML includes advanced elements like custom tag types, key aliases, and multi-line text blocks that simplify configuration files.</li>
            </ul>

            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h3 className="faq-question">Will the converter report syntax errors in my source JSON?</h3>
                <p className="faq-answer">
                  Yes. If your JSON is missing a quote, comma, or brace, the validator catches the exception and highlights the exact line and character position of the error so you can repair it.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Is it possible to add comments during conversion?</h3>
                <p className="faq-answer">
                  JSON does not support comments, so none will be present in your source. However, once the converter outputs your YAML text, you can easily insert comments (using <code>#</code> lines) inside the editor panel.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Can I specify custom indent sizes for the YAML output?</h3>
                <p className="faq-answer">
                  Yes. Use the tab size selector in the control bar to toggle between 2-space and 4-space alignments. The editor instantly updates the formatted output layout.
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
                <p className="affiliate-desc">Translate your YAML configurations back to compact JSON objects.</p>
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
                This is a privacy-first utility. All parsing and mapping runs inside your local browser.
              </p>
            </div>
          </aside>

        </div>
      </section>
    </main>
  );
}
export type { Metadata };
