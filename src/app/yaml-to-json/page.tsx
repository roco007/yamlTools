import React from 'react';
import { Metadata } from 'next';
import YamlWorkspace from '@/components/YamlWorkspace';
import { 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: "YAML to JSON Converter - Free Online Tool",
  description: "Convert YAML configurations to JSON objects instantly. Fast, free, and secure client-side converter with formatting configurations.",
};

export default function YamlToJsonPage() {
  return (
    <main className="container animate-fade-in" style={{ minHeight: '100vh', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', margin: '2.5rem 0 1.5rem 0' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          Convert YAML to JSON Online
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto' }}>
          Instantly transform your YAML files into formatted JSON schemas. All mapping operations occur locally 
          in your browser to ensure security.
        </p>
      </div>

      {/* Monetization Ready: Top Ad Banner */}
      <div className="ad-banner-top">
        <span>Advertiser Area - Responsive Top Banner (728x90)</span>
      </div>

      {/* Workspace Preconfigured to YAML to JSON */}
      <div className="glass-card" style={{ overflow: 'hidden', marginBottom: '3rem' }}>
        <YamlWorkspace initialMode="yaml-to-json" />
      </div>

      {/* SEO Section */}
      <section className="seo-section">
        <div className="seo-layout">
          
          <article className="seo-content">
            <h2>Why Convert YAML to JSON?</h2>
            <p>
              While YAML is excellent for configuration files due to its readability and comment support, it is not native to web APIs. JSON (JavaScript Object Notation) is the universal format for internet data exchange, database structures (like MongoDB), and RESTful application interfaces.
            </p>
            <p>
              Converting YAML to JSON is a common workflow step for developers who write client settings in YAML but must feed them to modern web applications or ingest schemas via server-side APIs. A browser-based converter makes it easy to translate these file formats instantly without installing compiler libraries locally.
            </p>

            <h2>Understanding the Serialization Mapping Rules</h2>
            <p>
              When translating structures from YAML to JSON, the converter maps data types using these standard protocols:
            </p>
            <ul>
              <li><strong>Objects & Maps:</strong> YAML blocks defined by keys and nested values are translated directly to JSON objects enclosed in curly braces (<code>{"{"} ... {"}"}</code>).</li>
              <li><strong>Arrays & Lists:</strong> Bulleted hyphen lists (<code>- item</code>) are mapped to bracketed JSON arrays (<code>[ ... ]</code>).</li>
              <li><strong>Scalars:</strong> Booleans (<code>true/false</code>), numbers (integers and floats), and null values translate directly to their native JSON equivalents.</li>
              <li><strong>Staging String Blocks:</strong> Multi-line strings marked in YAML with a pipe symbol (<code>|</code>) are parsed and concatenated using standard newline escape characters (<code>\n</code>) in JSON.</li>
            </ul>

            <h2>Loss of Features During Conversion</h2>
            <p>
              Please note that YAML includes a broader set of features than JSON. When converting, certain structural attributes are dropped to meet JSON standards:
            </p>
            <ul>
              <li><strong>Comments:</strong> Comments prefixed with <code>#</code> are completely stripped. JSON does not natively support comments.</li>
              <li><strong>YAML Anchors & Aliases:</strong> References (like <code>&anchor</code> and <code>*alias</code>) are dereferenced, meaning the converter expands the referenced data directly into duplicate keys in the JSON target.</li>
            </ul>

            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h3 className="faq-question">How are YAML comments mapped to JSON?</h3>
                <p className="faq-answer">
                  They are not. Because the JSON standard (RFC 8259) prohibits comments, all YAML comments are stripped during parsing. If you must keep comments, they have to be rewritten as string keys in the object body.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">Is the conversion process secure?</h3>
                <p className="faq-answer">
                  Yes. Your data is never transmitted to our servers or anywhere else. The conversion logic runs entirely on your local CPU inside your browser context, keeping sensitive files private.
                </p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">What happens to duplicate keys?</h3>
                <p className="faq-answer">
                  Under standard YAML rules, duplicating a key in a single mapping is illegal. If your input contains duplicate keys, the validator will mark it as invalid and halt the JSON conversion.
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
                <h4 className="affiliate-title">JSON to YAML</h4>
                <p className="affiliate-desc">Need to run the conversion in reverse? Map your JSON keys back to YAML files.</p>
              </div>
              <a href="/json-to-yaml" className="affiliate-link">
                Go to Reverse Converter <ArrowRight size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ marginBottom: '1.25rem' }}>
              <div>
                <h4 className="affiliate-title">YAML Validator</h4>
                <p className="affiliate-desc">Check if your source configuration file has any hidden syntax bugs.</p>
              </div>
              <a href="/yaml-validator" className="affiliate-link">
                Go to Validator <ArrowRight size={12} style={{ marginLeft: '4px' }} />
              </a>
            </div>

            <div className="glass-card affiliate-card" style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <ShieldCheck size={18} className="pulse-glow" style={{ color: 'var(--accent-primary)' }} />
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Secure Operations</h4>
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
