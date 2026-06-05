import React from 'react';
import { Metadata } from 'next';
import YamlWorkspace from '@/components/YamlWorkspace';
import { 
  ShieldCheck, 
  ExternalLink
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Free YAML Validator & Formatter Online (Instant Syntax Checker)",
  description: "Verify, debug, and beautify your YAML configurations in real-time. Bidirectional YAML to JSON converter. 100% private, client-side processing.",
};

export default function Home() {
  return (
    <main className="container animate-fade-in" style={{ minHeight: '100vh', margin: '0 auto' }}>
      
      {/* Top Header Section */}
      <div style={{ textAlign: 'center', margin: '2.5rem 0 1.5rem 0' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          Free YAML Validator & Formatter
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto' }}>
          Real-time syntax validation, automatic code formatting, and bidirectional conversion. 
          Your configurations are processed strictly on your machine — zero server transfers.
        </p>
      </div>

      {/* Monetization Ready: Top Ad Banner */}
      <div className="ad-banner-top">
        <span style={{ fontSize: '0.85rem' }}>Advertiser Area - Responsive Top Banner Placement (728x90)</span>
      </div>

      {/* Main Workspace Tool */}
      <div className="glass-card" style={{ overflow: 'hidden', marginBottom: '3rem' }}>
        <YamlWorkspace initialMode="validate" />
      </div>

      {/* SEO Articles & Sidebar Section */}
      <section className="seo-section">
        <div className="seo-layout">
          
          {/* Main SEO Article Content */}
          <article className="seo-content">
            <h2>How to Validate and Format YAML Online</h2>
            <p>
              YAML configurations are standard in modern development, but their indentation-sensitive syntax makes them prone to compilation errors. Follow these simple steps to ensure your files are syntax-valid and cleanly styled:
            </p>
            <ol>
              <li>Paste your raw configuration into the left-hand editor panel.</li>
              <li>Inspect validation alerts in real-time. If there is a syntax error, a red badge is shown and the editor marks the exact error location.</li>
              <li>Click <strong>Format & Beautify</strong> or choose the tab spacing (2 or 4 spaces) to automatically clean up alignment.</li>
              <li>Toggle <strong>YAML to JSON</strong> to extract parsed key-value JSON outputs for database operations.</li>
              <li>Click the Copy or Download button to save your code. You can also click <strong>Share</strong> to send the workspace setup to a teammate.</li>
            </ol>

            <h2>What is YAML and Why Does Validation Matter?</h2>
            <p>
              YAML (which stands for <em>YAML Ain&apos;t Markup Language</em>) is a human-readable data serialization standard. It is widely adopted for configuration files in developer utilities like Docker Compose (<code>docker-compose.yml</code>), Kubernetes manifests (<code>k8s.yaml</code>), GitHub Actions workflows, and server frameworks.
            </p>
            <p>
              Unlike JSON or XML, YAML relies strictly on whitespace indentation to structure objects, arrays, and scalars. While this makes files exceptionally clean to read, a single wrong space or tab character can break your deployment pipeline. Real-time validation helps you intercept these issues before they reach your repository.
            </p>

            <h2>Common YAML Syntax and Formatting Errors</h2>
            <p>
              When validating YAML files, developers frequently hit these syntax issues:
            </p>
            <ul>
              <li><strong>Forbidden Tabs:</strong> The YAML specification strictly prohibits tab characters for indentation. You must always use spaces. Our tool highlights tab characters automatically.</li>
              <li><strong>Missing Colon Spacing:</strong> Colons separating key-value pairs must always be followed by a space (e.g., <code>host: localhost</code> is valid, while <code>host:localhost</code> is not).</li>
              <li><strong>String Literal Special Characters:</strong> If a string value contains special characters (like <code>:</code>, <code>{"{"}</code>, <code>{"}"}</code>, or <code>[</code>), it must be enclosed in single or double quotes to prevent conflicts with structural markers.</li>
              <li><strong>Inconsistent Indentation:</strong> Parent and child relationships must align consistently. A common bug is mixing 2-space and 4-space alignments in the same document.</li>
            </ul>

            <h2>YAML vs JSON: Key Differences</h2>
            <p>
              While both YAML and JSON are data serialization languages, they serve different operational roles:
            </p>

            <div className="comparison-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>YAML</th>
                    <th>JSON</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Human Readability</strong></td>
                    <td>Excellent (No brackets, minimal syntax)</td>
                    <td>Moderate (Verbose braces and commas)</td>
                  </tr>
                  <tr>
                    <td><strong>Comments Support</strong></td>
                    <td>Yes (Using <code>#</code> lines)</td>
                    <td>No (Standard JSON prohibits comments)</td>
                  </tr>
                  <tr>
                    <td><strong>Data Types</strong></td>
                    <td>Rich (Supports sets, maps, anchors)</td>
                    <td>Standard (Strings, numbers, arrays, booleans)</td>
                  </tr>
                  <tr>
                    <td><strong>Structure</strong></td>
                    <td>Indentation-based (whitespace-sensitive)</td>
                    <td>Brackets & Braces based</td>
                  </tr>
                  <tr>
                    <td><strong>Primary Use Case</strong></td>
                    <td>Configurations (Docker, K8s, Ansible)</td>
                    <td>Web APIs & Database records</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h3 className="faq-question">Does this YAML Validator send my data to a server?</h3>
                <p className="faq-answer">
                  No. All calculations, parsing, syntax checking, and formatting take place in your local web browser. Your private API keys, connection strings, or cloud configurations are 100% secure and never transmitted online.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Why does my YAML file throw a syntax error when using tabs?</h3>
                <p className="faq-answer">
                  According to the official YAML specification, tab characters are not allowed for indentation. This rule ensures that files render consistently across different text editors, OS platforms, and build pipelines. Use 2 or 4 spaces instead.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">How do I preserve comments when formatting YAML?</h3>
                <p className="faq-answer">
                  Our Formatter utilizes a native AST-preserving parser that reads and maps your comments (marked with <code>#</code>) directly to their respective nodes, meaning comments remain intact when beautifying.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Can I load large YAML files?</h3>
                <p className="faq-answer">
                  Yes. You can drag and drop any file directly onto the editor panels. Since processing runs locally, the editor can load large files without hitting network timeouts.
                </p>
              </div>
            </div>
          </article>

          {/* Right Sidebar */}
          <aside>
            {/* Monetization Sidebar Ad */}
            <div className="ad-sidebar">
              <span>Sidebar Ad Placeholder (300x250)</span>
            </div>

            {/* Growth / Affiliate Promos */}
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Developer Resources
            </h3>
            
            <div className="glass-card affiliate-card" style={{ marginBottom: '1.25rem' }}>
              <div>
                <h4 className="affiliate-title">Premium Cloud Hosting</h4>
                <p className="affiliate-desc">Deploy your Next.js apps with global CDN, edge computing, and automatic SSL configuration.</p>
              </div>
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="affiliate-link">
                Deploy Now <ExternalLink size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ marginBottom: '1.25rem' }}>
              <div>
                <h4 className="affiliate-title">Secure VPN for Devs</h4>
                <p className="affiliate-desc">Encrypt your connection and access staging environments securely from any remote location.</p>
              </div>
              <a href="#" className="affiliate-link">
                Get Deal <ExternalLink size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <ShieldCheck size={18} className="pulse-glow" style={{ color: 'var(--accent-primary)' }} />
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Privacy Assurance</h4>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                This tool operates client-side. No cookies are tracked, no trackers are loaded, and your input values are wiped when you close the tab.
              </p>
            </div>
          </aside>

        </div>
      </section>
    </main>
  );
}
