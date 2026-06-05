'use client';

import React, { useState, useEffect, useRef, useTransition } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import YAML from 'yaml';
import { 
  CheckCircle, 
  AlertCircle, 
  Copy, 
  Download, 
  Trash2, 
  FileText, 
  Share2, 
  History, 
  Sun, 
  Moon, 
  FileUp
} from 'lucide-react';
import styles from './YamlWorkspace.module.css';

// Type definitions
interface HistoryItem {
  id: string;
  timestamp: string;
  type: string;
  inputSnippet: string;
  inputVal: string;
}

interface YamlWorkspaceProps {
  initialMode?: 'validate' | 'format' | 'yaml-to-json' | 'json-to-yaml';
}

const SAMPLE_YAML = `# Sample configuration file
server:
  host: 127.0.0.1
  port: 8080
  enable_ssl: true
  cors:
    - http://localhost:3000
    - https://app.example.com
database:
  driver: postgres
  connections:
    max: 20
    idle: 5
  options:
    - sslmode=disable
    - connect_timeout=10
`;

const SAMPLE_JSON = `{
  "server": {
    "host": "127.0.0.1",
    "port": 8080,
    "enable_ssl": true,
    "cors": [
      "http://localhost:3000",
      "https://app.example.com"
    ]
  },
  "database": {
    "driver": "postgres",
    "connections": {
      "max": 20,
      "idle": 5
    },
    "options": [
      "sslmode=disable",
      "connect_timeout=10"
    ]
  }
}`;

export default function YamlWorkspace({ initialMode = 'validate' }: YamlWorkspaceProps) {
  const [mode, setMode] = useState<'validate' | 'format' | 'yaml-to-json' | 'json-to-yaml'>(initialMode);
  const [inputVal, setInputVal] = useState<string>('');
  const [outputVal, setOutputVal] = useState<string>('');
  const [indent, setIndent] = useState<number>(2);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  
  // Validation status states
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [errorDetails, setErrorDetails] = useState<{ message: string; line?: number; col?: number } | null>(null);
  
  // Interaction states
  const [isPending, startTransition] = useTransition();
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Editor references
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<Monaco | null>(null);

  // Sync mode with route if needed, otherwise local state handles it
  useEffect(() => {
    setMode(initialMode);
    // Clear input/output when route mode changes, but populate a default sample
    const sample = initialMode === 'json-to-yaml' ? SAMPLE_JSON : SAMPLE_YAML;
    setInputVal(sample);
  }, [initialMode]);

  // Read theme from document body
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLight = document.body.classList.contains('light-theme');
      setTheme(isLight ? 'light' : 'dark');
      
      // Load history
      const savedHistory = localStorage.getItem('yaml_tool_history');
      if (savedHistory) {
        try {
          setHistoryList(JSON.parse(savedHistory));
        } catch (e) {
          console.error("Failed to parse history", e);
        }
      }
    }
  }, []);

  // Handle share parameters on load
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash;
      if (hash.startsWith('#share=')) {
        try {
          const encoded = hash.substring(7);
          const decodedStr = decodeURIComponent(escape(atob(encoded)));
          const decoded = JSON.parse(decodedStr);
          if (decoded.i) setInputVal(decoded.i);
          if (decoded.m) setMode(decoded.m);
          if (decoded.d) setIndent(decoded.d);
          showToast("Workspace loaded from shared link!");
          // Clean hash
          window.history.replaceState(null, '', window.location.pathname);
        } catch (err) {
          console.error("Failed to decode shared link", err);
          showToast("Error loading shared link.");
        }
      }
    }
  }, []);



  // Theme Toggler
  const toggleTheme = () => {
    if (typeof window !== 'undefined') {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      setTheme(nextTheme);
      if (nextTheme === 'light') {
        document.body.classList.add('light-theme');
      } else {
        document.body.classList.remove('light-theme');
      }
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleEditorDidMount = (editor: any, monaco: Monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    updateEditorMarkers();
  };

  // Helper: Get Line/Col for JSON parsing errors
  const getJsonErrorPosition = (text: string, msg: string) => {
    const posRegex = /position\s+(\d+)/i;
    const match = msg.match(posRegex);
    if (match) {
      const pos = parseInt(match[1], 10);
      let line = 1;
      let col = 1;
      for (let i = 0; i < pos && i < text.length; i++) {
        if (text[i] === '\n') {
          line++;
          col = 1;
        } else {
          col++;
        }
      }
      return { line, col };
    }
    return { line: 1, col: 1 };
  };

  // Perform validation, format, or conversions
  const processInput = React.useCallback(() => {
    if (!inputVal.trim()) {
      setIsValid(null);
      setErrorDetails(null);
      setOutputVal('');
      return;
    }

    try {
      if (mode === 'json-to-yaml') {
        // Parse JSON input
        const jsonParsed = JSON.parse(inputVal);
        setIsValid(true);
        setErrorDetails(null);
        
        // Convert to YAML
        const yamlOutput = YAML.stringify(jsonParsed, { indent: indent });
        setOutputVal(yamlOutput);
      } else {
        // YAML operations: parse document to validate syntax
        const doc = YAML.parseDocument(inputVal);
        
        if (doc.errors && doc.errors.length > 0) {
          const firstErr = doc.errors[0];
          const linePos = firstErr.linePos && firstErr.linePos[0];
          setErrorDetails({
            message: firstErr.message,
            line: linePos ? linePos.line : undefined,
            col: linePos ? linePos.col : undefined
          });
          setIsValid(false);
          setOutputVal('');
        } else {
          setIsValid(true);
          setErrorDetails(null);

          if (mode === 'validate') {
            setOutputVal('YAML Syntax is Valid!\n\nNo errors found.');
          } else if (mode === 'format') {
            const formatted = doc.toString({ indent: indent });
            setOutputVal(formatted);
          } else if (mode === 'yaml-to-json') {
            const parsedObj = doc.toJSON();
            setOutputVal(JSON.stringify(parsedObj, null, indent));
          }
        }
      }
    } catch (err: unknown) {
      setIsValid(false);
      const errMsg = err instanceof Error ? err.message : String(err);
      if (mode === 'json-to-yaml') {
        const details = getJsonErrorPosition(inputVal, errMsg);
        setErrorDetails({
          message: errMsg,
          line: details.line,
          col: details.col
        });
      } else {
        setErrorDetails({
          message: errMsg
        });
      }
      setOutputVal('');
    }
  }, [inputVal, mode, indent]);

  // Update Monaco's red squiggly highlights for errors
  const updateEditorMarkers = React.useCallback(() => {
    if (!editorRef.current || !monacoRef.current) return;
    const editor = editorRef.current;
    const monaco = monacoRef.current;
    const model = editor.getModel();
    if (!model) return;

    if (errorDetails && errorDetails.line && errorDetails.col) {
      monaco.editor.setModelMarkers(model, 'yaml-tool', [
        {
          startLineNumber: errorDetails.line,
          startColumn: Math.max(1, errorDetails.col - 1),
          endLineNumber: errorDetails.line,
          endColumn: errorDetails.col + 5,
          message: errorDetails.message,
          severity: monaco.MarkerSeverity.Error,
        }
      ]);
    } else {
      monaco.editor.setModelMarkers(model, 'yaml-tool', []);
    }
  }, [errorDetails]);

  // Run validation/formatting when input, mode, or indent changes
  useEffect(() => {
    // Debounce processing slightly using startTransition for high-performance typing
    const timer = setTimeout(() => {
      startTransition(() => {
        processInput();
      });
    }, 150);

    return () => clearTimeout(timer);
  }, [processInput]);

  // Set/clear editor markers for syntax errors
  useEffect(() => {
    updateEditorMarkers();
  }, [updateEditorMarkers]);

  // Save current workspace state to LocalStorage history
  const saveToHistory = () => {
    if (!inputVal.trim() || isValid === false) {
      showToast("Only valid documents can be saved to history.");
      return;
    }

    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: mode,
      inputSnippet: inputVal.trim().substring(0, 60) + (inputVal.trim().length > 60 ? '...' : ''),
      inputVal: inputVal
    };

    const updated = [newItem, ...historyList.filter(item => item.inputVal !== inputVal)].slice(0, 10);
    setHistoryList(updated);
    localStorage.setItem('yaml_tool_history', JSON.stringify(updated));
    showToast("Workspace saved to history!");
  };

  const loadFromHistory = (item: HistoryItem) => {
    setInputVal(item.inputVal);
    setMode(item.type as 'validate' | 'format' | 'yaml-to-json' | 'json-to-yaml');
    setIsHistoryOpen(false);
    showToast("Loaded session from history!");
  };

  const clearHistory = () => {
    setHistoryList([]);
    localStorage.removeItem('yaml_tool_history');
    showToast("History cleared.");
  };

  // Share base64-encoded URL
  const copyShareLink = () => {
    try {
      const data = {
        i: inputVal,
        m: mode,
        d: indent
      };
      // Unicode safe Base64 encoding
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
      const shareUrl = `${window.location.origin}${window.location.pathname}#share=${encoded}`;
      
      navigator.clipboard.writeText(shareUrl);
      showToast("Shareable link copied to clipboard!");
    } catch (e) {
      console.error(e);
      showToast("Error generating shareable link.");
    }
  };

  // Copy output to clipboard
  const copyOutput = () => {
    if (!outputVal) return;
    navigator.clipboard.writeText(outputVal);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
    showToast("Output copied to clipboard!");
  };

  // Download output as file
  const downloadOutput = () => {
    if (!outputVal) return;
    
    let extension = '.yaml';
    let mimeType = 'text/yaml';
    if (mode === 'yaml-to-json') {
      extension = '.json';
      mimeType = 'application/json';
    }

    const blob = new Blob([outputVal], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `output_${Date.now()}${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("File downloaded successfully!");
  };

  // Load sample content
  const loadSample = () => {
    if (mode === 'json-to-yaml') {
      setInputVal(SAMPLE_JSON);
    } else {
      setInputVal(SAMPLE_YAML);
    }
    showToast("Sample loaded!");
  };

  // Clear workspace
  const clearWorkspace = () => {
    setInputVal('');
    setOutputVal('');
    setIsValid(null);
    setErrorDetails(null);
    showToast("Workspace cleared.");
  };

  // File Upload Handlers (Drag & Drop)
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      readFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      readFile(file);
    }
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        setInputVal(text);
        showToast(`Loaded ${file.name}`);
      }
    };
    reader.readAsText(file);
  };

  // Keyboard shortcut listener
  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Ctrl+Enter or Cmd+Enter triggers format if applicable
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      processInput();
      showToast("Processed input");
    }
  };

  return (
    <div className={styles.workspaceContainer} onKeyDown={handleKeyDown}>
      {/* Control Bar */}
      <div className={styles.controlBar}>
        <div className={styles.modeTabs}>
          <button 
            className={`${styles.tabBtn} ${mode === 'validate' ? styles.tabActive : ''}`}
            onClick={() => setMode('validate')}
          >
            Validate
          </button>
          <button 
            className={`${styles.tabBtn} ${mode === 'format' ? styles.tabActive : ''}`}
            onClick={() => setMode('format')}
          >
            Format & Beautify
          </button>
          <button 
            className={`${styles.tabBtn} ${mode === 'yaml-to-json' ? styles.tabActive : ''}`}
            onClick={() => setMode('yaml-to-json')}
          >
            YAML to JSON
          </button>
          <button 
            className={`${styles.tabBtn} ${mode === 'json-to-yaml' ? styles.tabActive : ''}`}
            onClick={() => setMode('json-to-yaml')}
          >
            JSON to YAML
          </button>
        </div>

        <div className={styles.settingsGroup}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tab Size:</span>
            <select 
              value={indent} 
              onChange={(e) => setIndent(Number(e.target.value))}
              className={styles.selectInput}
            >
              <option value={2}>2 Spaces</option>
              <option value={4}>4 Spaces</option>
            </select>
          </div>

          <button onClick={loadSample} className={styles.actionBtn}>
            <FileText size={14} /> Sample
          </button>

          <label className={styles.actionBtn} style={{ cursor: 'pointer' }}>
            <FileUp size={14} /> Upload
            <input 
              type="file" 
              accept=".yaml,.yml,.json,.txt" 
              onChange={handleFileChange} 
              style={{ display: 'none' }} 
            />
          </label>

          <button onClick={clearWorkspace} className={styles.actionBtn}>
            <Trash2 size={14} /> Clear
          </button>

          <button 
            onClick={saveToHistory} 
            className={styles.actionBtn}
            title="Save session to history"
          >
            <History size={14} /> Save
          </button>

          <button 
            onClick={copyShareLink} 
            className={styles.actionBtn}
            title="Copy link to this session"
          >
            <Share2 size={14} /> Share
          </button>

          <button onClick={toggleTheme} className={styles.actionBtn} title="Toggle theme">
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          
          <button 
            onClick={() => setIsHistoryOpen(!isHistoryOpen)} 
            className={`${styles.actionBtn} ${isHistoryOpen ? styles.accentBtn : ''}`}
          >
            History
          </button>
        </div>
      </div>

      {/* Editor & Preview Workspace */}
      <div 
        className={styles.workspacePanels}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isDragging && (
          <div className={styles.dragOverlay}>
            <FileUp size={48} className="pulse-glow" />
            <p>Drop your YAML or JSON file here to upload</p>
          </div>
        )}

        {/* Input Panel */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span>Input ({mode === 'json-to-yaml' ? 'JSON' : 'YAML'})</span>
            <span style={{ fontSize: '0.75rem', textTransform: 'lowercase', color: 'var(--text-muted)' }}>
              Drag & drop files supported
            </span>
          </div>
          <div className={styles.editorWrapper}>
            <Editor
              height="100%"
              language={mode === 'json-to-yaml' ? 'json' : 'yaml'}
              theme={theme === 'dark' ? 'vs-dark' : 'light'}
              value={inputVal}
              onChange={(value) => setInputVal(value || '')}
              onMount={handleEditorDidMount}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                wordWrap: 'on',
                automaticLayout: true,
                scrollBeyondLastLine: false,
                tabSize: indent,
                insertSpaces: true,
                renderWhitespace: 'selection',
                scrollbar: {
                  vertical: 'visible',
                  horizontal: 'visible'
                }
              }}
            />
          </div>
          
          {/* Validation Banner */}
          <div className={styles.statusBar}>
            <div className={styles.statusIndicator}>
              {isValid === null && (
                <span className={styles.statusInfo}>Enter some text to validate</span>
              )}
              {isValid === true && (
                <span className={styles.statusValid}>
                  <CheckCircle size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                  Syntax Valid
                </span>
              )}
              {isValid === false && (
                <span className={styles.statusInvalid}>
                  <AlertCircle size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                  Syntax Invalid
                </span>
              )}
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              {isPending ? 'Validating...' : 'Real-time validation'}
            </div>
          </div>

          {/* Detailed error box */}
          {isValid === false && errorDetails && (
            <div className={styles.errorBox}>
              <div className={styles.errorTitle}>
                <AlertCircle size={14} /> Error Details
              </div>
              <div>{errorDetails.message}</div>
              {errorDetails.line !== undefined && (
                <div style={{ marginTop: '0.2rem', fontWeight: 600 }}>
                  Location: Line {errorDetails.line}{errorDetails.col !== undefined ? `, Col ${errorDetails.col}` : ''}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Output Panel */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span>
              {mode === 'validate' && 'Validation Report'}
              {mode === 'format' && 'Formatted YAML'}
              {mode === 'yaml-to-json' && 'JSON Output'}
              {mode === 'json-to-yaml' && 'YAML Output'}
            </span>
            {outputVal && (
              <div className={styles.headerActions}>
                <button 
                  onClick={copyOutput} 
                  className={styles.headerBtn}
                  title="Copy output to clipboard"
                >
                  <Copy size={14} style={{ color: isCopied ? 'var(--color-success)' : 'inherit' }} />
                </button>
                <button 
                  onClick={downloadOutput} 
                  className={styles.headerBtn}
                  title="Download output as file"
                >
                  <Download size={14} />
                </button>
              </div>
            )}
          </div>
          <div className={styles.editorWrapper}>
            {mode === 'validate' ? (
              <div style={{ padding: '1.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: isValid ? 'var(--color-success)' : (isValid === false ? 'var(--color-error)' : 'var(--text-secondary)') }}>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{outputVal || 'Awaiting input...'}</pre>
              </div>
            ) : (
              <Editor
                height="100%"
                language={mode === 'yaml-to-json' ? 'json' : 'yaml'}
                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                value={outputVal}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  wordWrap: 'on',
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                  tabSize: indent,
                  domReadOnly: true,
                }}
              />
            )}
          </div>
          <div className={styles.statusBar}>
            <div style={{ color: 'var(--text-muted)' }}>
              {outputVal ? `${outputVal.split('\n').length} lines generated` : 'No output'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-success)', fontSize: '0.75rem', fontWeight: 600 }}>
              <span className="pulse-glow" style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-success)' }}></span>
              Local Processing
            </div>
          </div>
        </div>

        {/* History Panel (Drawer) */}
        {isHistoryOpen && (
          <div className={styles.historyPanel}>
            <div className={styles.historyHeader}>
              <span className={styles.historyTitle}>Formatting History</span>
              <button 
                onClick={clearHistory} 
                className={styles.headerBtn} 
                title="Clear all history"
                style={{ fontSize: '0.75rem', gap: '0.2rem' }}
              >
                <Trash2 size={12} /> Clear All
              </button>
            </div>
            <div className={styles.historyList}>
              {historyList.length === 0 ? (
                <div className={styles.historyEmpty}>
                  No saved history yet. Click &quot;Save&quot; to save your current session.
                </div>
              ) : (
                historyList.map((item) => (
                  <div 
                    key={item.id} 
                    className={styles.historyItem}
                    onClick={() => loadFromHistory(item)}
                  >
                    <div className={styles.historyItemMeta}>
                      <span className={styles.historyItemType}>{item.type.replace(/-/g, ' ')}</span>
                      <span>{item.timestamp}</span>
                    </div>
                    <div className={styles.historyItemSnippet}>
                      {item.inputSnippet}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Share / Toast notification */}
      {toastMessage && (
        <div className={styles.toast}>
          <CheckCircle size={16} style={{ color: 'var(--color-success)' }} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
