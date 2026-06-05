import React from 'react';
import { Metadata } from 'next';
import YamlWorkspace from '@/components/YamlWorkspace';
import { 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Free Online YAML Formatter - Beautify & Clean YAML",
  description: "Auto-indent, format, and beautify your YAML configurations. Configurable indentation spacing (2 or 4 spaces) with comments preserved. Private and client-side.",
};

export default function YamlFormatterPage() {
  return (
    <main className="container animate-fade-in" style={{ minHeight: '100vh', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', margin: '2.5rem 0 1.5rem 0' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          Online YAML Formatter & Beautifier
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto' }}>
          Format and clean up messy, unstructured YAML files in one click. Restructure mappings, list nodes, 
          and preserve comments without leaking any data.
        </p>
      </div>

      {/* Monetization Ready: Top Ad Banner */}
      <div className="ad-banner-top">
        <span>Advertiser Area - Responsive Top Banner (728x90)</span>
      </div>

      {/* Workspace Preconfigured to Format */}
      <div className="glass-card" style={{ overflow: 'hidden', marginBottom: '3rem' }}>
        <YamlWorkspace initialMode="format" />
      </div>

      {/* SEO Section */}
      <section className="seo-section">
        <div className="seo-layout">
          
          <article className="seo-content">
            <h2>What is a YAML Formatter?</h2>
            <p>
              A YAML formatter is a developer tool designed to organize, align, and clean up the structural hierarchy of YAML configurations. Messy, unformatted files can make debugging difficult and cloud server configurations hard to read. Beautifying your YAML makes it easier to comprehend nested maps, keys, values, and list blocks.
            </p>
            <p>
              By parsing your code into an Abstract Syntax Tree (AST) and stringifying it back, our formatter standardizes tab size (spacing rules), removes stray spaces, aligns nested keys, and groups list points cleanly, all while preserving valuable document comments.
            </p>

            <h2>Benefits of Formatting YAML Configurations</h2>
            <p>
              Maintaining a clean structure inside configuration templates yields major operational advantages:
            </p>
            <ul>
              <li><strong>Improved Code Review:</strong> Standardized indentation prevents diff clutter in Git commits, so reviewers focus on meaningful changes rather than spacing noise.</li>
              <li><strong>Faster Debugging:</strong> Properly aligned objects make nesting hierarchies clear, helping you trace structural parent-child links in milliseconds.</li>
              <li><strong>Preserved Comments:</strong> Documenting configurations with comments is critical. Our formatter ensures your notes (using the <code>#</code> prefix) remain aligned with the code nodes they explain.</li>
            </ul>

            <h2>Indentation Guidelines: 2 vs 4 Spaces</h2>
            <p>
              YAML supports any number of spaces for nesting, but standard development patterns have converged on two distinct preferences:
            </p>
            <ol>
              <li><strong>2-Space Indentation (Recommended):</strong> The standard convention for large clouds (like Kubernetes, Ansible, or Docker Compose). Using 2 spaces keeps documents compact, preventing deeply nested structures from stretching horizontally off-screen.</li>
              <li><strong>4-Space Indentation:</strong> Frequently used in general application configurations (like Spring Boot properties or Python package settings). This provides distinct contrast but can make deep trees look wide.</li>
            </ol>

            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h3 className="faq-question">Does formatting YAML alter my data values?</h3>
                <p className="faq-answer">
                  No. The formatting engine only alters structural whitespace. String values, key definitions, booleans, and list items remain untouched, assuring data integrity.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">How does comment preservation work?</h3>
                <p className="faq-answer">
                  Our formatting logic reads the input file and generates a document tree where comments are stored as node properties. When stringified back to text, the generator positions the comment lines exactly next to their original properties.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Why did formatting make my document change order?</h3>
                <p className="faq-answer">
                  By default, standard YAML parsing respects document keys in their input order. Unlike some tools, our beautifier preserves the original key sequence and does not auto-sort keys, ensuring your logic flows exactly how you authored it.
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
                <h4 className="affiliate-title">YAML Validator</h4>
                <p className="affiliate-desc">Want to run syntax checks and linter rules on your file instead?</p>
              </div>
              <a href="/yaml-validator" className="affiliate-link">
                Go to Validator <ArrowRight size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ marginBottom: '1.25rem' }}>
              <div>
                <h4 className="affiliate-title">YAML to JSON</h4>
                <p className="affiliate-desc">Transform your formatted configurations to compact JSON objects.</p>
              </div>
              <a href="/yaml-to-json" className="affiliate-link">
                Go to Converter <ArrowRight size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <ShieldCheck size={18} className="pulse-glow" style={{ color: 'var(--accent-primary)' }} />
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Zero Data Tracking</h4>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                This is a privacy-first utility. All formatting logic runs inside your local browser.
              </p>
            </div>
          </aside>

        </div>
      </section>
    </main>
  );
}
export type { Metadata };
