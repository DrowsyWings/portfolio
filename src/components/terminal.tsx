import React, { useEffect, useRef, useState } from 'react';
import './terminal.scss';

const introLines = [
  'Student by enrollment, developer by trial.',
  'I create, crash, debug, and deploy',
  'Open-source contributor by choice.',
];

const useTypewriter = (lines: string[], speed = 38, lineDelay = 350) => {
  const [displayed, setDisplayed] = useState<string[]>(() => lines.map(() => ''));
  const [activeLine, setActiveLine] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setDisplayed(lines);
      setActiveLine(lines.length);
      setDone(true);
      return;
    }

    let line = 0;
    let char = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (line >= lines.length) {
        setDone(true);
        return;
      }
      setActiveLine(line);
      if (char <= lines[line].length) {
        const current = lines[line].slice(0, char);
        setDisplayed(prev => {
          const next = [...prev];
          next[line] = current;
          return next;
        });
        char += 1;
        timer = setTimeout(tick, speed);
      } else {
        line += 1;
        char = 0;
        timer = setTimeout(tick, lineDelay);
      }
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [lines, speed, lineDelay]);

  return { displayed, activeLine, done };
};

// Reusable pieces so command output matches the original terminal styling.
const Field: React.FC<{ name: string; children: React.ReactNode }> = ({
  name,
  children,
}) => (
  <>
    <div className="terminal-line">
      <span className="prompt">&gt;</span>
      <span className="property"> drowsy.{name}</span>
    </div>
    <div className="terminal-line value">{children}</div>
  </>
);

const WhoAmI: React.FC = () => (
  <>
    <Field name="status">
      <span className="string">"Open to opportunities"</span>
    </Field>
    <Field name="contact">
      [{' '}
      <a href="mailto:anishtak282@gmail.com">anishtak282@gmail.com</a>,{' '}
      <a
        href="https://www.linkedin.com/in/anish-tak/"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>
      ,{' '}
      <a href="https://github.com/DrowsyWings/" target="_blank" rel="noreferrer">
        GitHub
      </a>{' '}
      ]
    </Field>
    <Field name="languages">
      [ <span className="string">"TypeScript"</span>,{' '}
      <span className="string">"C++"</span>, <span className="string">"Go"</span>
      , <span className="string">"React"</span> ]
    </Field>
    <Field name="education">
      <span className="string">"Undergraduate from IIT Roorkee"</span>
    </Field>
    <Field name="interests">
      [ <span className="string">"ricing"</span>,{' '}
      <span className="string">"distro-hopping"</span>,{' '}
      <span className="string">"badminton"</span>,{' '}
      <span className="string">"traveling"</span> ]
    </Field>
  </>
);

const RESUME_URL =
  'https://drive.google.com/file/d/1Z-ib1a4aWnzSyjQYrHE55LiiQLbuglJF/view?usp=sharing';

interface Command {
  desc: string;
  run: () => React.ReactNode;
}

const commands: Record<string, Command> = {
  help: {
    desc: 'list available commands',
    run: () => (
      <div className="cmd-help">
        {Object.entries(commands).map(([name, cmd]) => (
          <div className="terminal-line" key={name}>
            <span className="property">{name.padEnd(12, ' ')}</span>
            <span className="help-desc">{cmd.desc}</span>
          </div>
        ))}
      </div>
    ),
  },
  whoami: {
    desc: 'who is drowsy?',
    run: () => <WhoAmI />,
  },
  skills: {
    desc: 'languages & tools',
    run: () => (
      <div className="terminal-line value">
        [ <span className="string">"TypeScript"</span>,{' '}
        <span className="string">"C++"</span>,{' '}
        <span className="string">"Go"</span>,{' '}
        <span className="string">"React"</span>,{' '}
        <span className="string">"Python"</span>,{' '}
        <span className="string">"Linux"</span> ]
      </div>
    ),
  },
  projects: {
    desc: 'see what I built',
    run: () => (
      <div className="cmd-output-block">
        <div className="terminal-line">
          <span className="property">GSoC 2025</span> — Rebuilding KDE
          mentorship.kde.org
        </div>
        <div className="terminal-line">
          <span className="property">Win2Linux</span> — distro recommender (KDE
          SoK)
        </div>
        <div className="terminal-line">
          <span className="property">web-crawler</span> — depth-limited BFS
          crawler in Go
        </div>
        <div className="terminal-line">
          <span className="property">cph-leetcode</span> — VS Code extension for
          LeetCode
        </div>
        <div className="terminal-line hint">
          scroll down to explore them in detail &darr;
        </div>
      </div>
    ),
  },
  contact: {
    desc: 'how to reach me',
    run: () => (
      <div className="terminal-line value">
        [{' '}
        <a href="mailto:anishtak282@gmail.com">anishtak282@gmail.com</a>,{' '}
        <a
          href="https://www.linkedin.com/in/anish-tak/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        ,{' '}
        <a
          href="https://github.com/DrowsyWings/"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>{' '}
        ]
      </div>
    ),
  },
  resume: {
    desc: 'open my resume',
    run: () => (
      <div className="terminal-line value">
        "
        <a href={RESUME_URL} target="_blank" rel="noreferrer">
          drowsy.pdf
        </a>
        "
      </div>
    ),
  },
  education: {
    desc: 'where I study',
    run: () => (
      <div className="terminal-line value">
        <span className="string">"Undergraduate from IIT Roorkee"</span>
      </div>
    ),
  },
  interests: {
    desc: 'what I do for fun',
    run: () => (
      <div className="terminal-line value">
        [ <span className="string">"ricing"</span>,{' '}
        <span className="string">"distro-hopping"</span>,{' '}
        <span className="string">"badminton"</span>,{' '}
        <span className="string">"traveling"</span> ]
      </div>
    ),
  },
  fastfetch: {
    desc: 'rip neofetch, long live fastfetch',
    run: () => (
      <pre className="neofetch">
        <span className="property">drowsy@portfolio</span>
        {'\n'}----------------{'\n'}
        <span className="property">OS</span>: EndeavourOS {'\n'}
        <span className="property">Shell</span>: fish{'\n'}
        <span className="property">Editor</span>: nvim{'\n'}
        <span className="property">WM</span>: ricing in progress{'\n'}
        <span className="property">Host</span>: IIT Roorkee{'\n'}
        <span className="property">Uptime</span>: weekends
      </pre>
    ),
  },
  clear: {
    desc: 'clear the terminal',
    run: () => null,
  },
};

interface HistoryEntry {
  id: number;
  command: string;
  output: React.ReactNode;
}

const longestCommonPrefix = (words: string[]): string => {
  if (words.length === 0) return '';
  let prefix = words[0];
  for (const word of words.slice(1)) {
    while (!word.startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
    }
  }
  return prefix;
};

let entryId = 0;

const Terminal: React.FC = () => {
  const { displayed, activeLine, done } = useTypewriter(introLines);

  const [entries, setEntries] = useState<HistoryEntry[]>(() => [
    { id: entryId++, command: 'whoami', output: <WhoAmI /> },
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState<number | null>(null);

  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCmdHistory(prev => [...prev, trimmed]);
    setHistIndex(null);
    setInput('');

    const name = trimmed.split(/\s+/)[0].toLowerCase();

    if (name === 'clear') {
      setEntries([]);
      return;
    }

    const cmd = commands[name];
    const output = cmd ? (
      cmd.run()
    ) : (
      <div className="terminal-line error">
        command not found: {name}. Type{' '}
        <span className="cmd-ref">help</span> for options.
      </div>
    );

    setEntries(prev => [...prev, { id: entryId++, command: trimmed, output }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const prefix = input.trim().toLowerCase();
      if (!prefix) return;
      const matches = Object.keys(commands).filter(name =>
        name.startsWith(prefix)
      );
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        const common = longestCommonPrefix(matches);
        if (common.length > prefix.length) {
          setInput(common);
        } else {
          // At a branch point: list the candidates, shell-style.
          setEntries(prev => [
            ...prev,
            {
              id: entryId++,
              command: input.trim(),
              output: (
                <div className="terminal-line">
                  {matches.map(m => (
                    <span className="property completion-option" key={m}>
                      {m}
                    </span>
                  ))}
                </div>
              ),
            },
          ]);
        }
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = histIndex === null ? cmdHistory.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIndex === null) return;
      const next = histIndex + 1;
      if (next >= cmdHistory.length) {
        setHistIndex(null);
        setInput('');
      } else {
        setHistIndex(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <div className="terminal-container">
      <div className="hero-section">
        <div className="availability-pill">
          <span className="status-dot" />
          Open to opportunities
        </div>

        <div className="hero-header">
          <span className="terminal-prompt">&gt;</span>
          <span className="terminal-name">
            Anish Tak
            <span className="terminal-cursor">█</span>
          </span>
        </div>

        <div className="hero-content">
          {introLines.map((_, i) => (
            <p className="intro-line" key={i}>
              {displayed[i] || ' '}
              {!done && activeLine === i && (
                <span className="type-cursor">█</span>
              )}
            </p>
          ))}
        </div>
      </div>

      <div className="terminal-window">
        <div className="terminal-titlebar">
          <div className="terminal-buttons">
            <span className="btn-close"></span>
            <span className="btn-minimize"></span>
            <span className="btn-maximize"></span>
          </div>
          <span className="terminal-title">drowsy@portfolio: ~</span>
        </div>

        <div
          className="terminal-body"
          ref={bodyRef}
          onClick={() => inputRef.current?.focus()}
        >
          {entries.map(entry => (
            <div className="terminal-entry" key={entry.id}>
              <div className="terminal-line command-echo">
                <span className="prompt">&gt;</span>
                <span className="command-text"> {entry.command}</span>
              </div>
              {entry.output}
            </div>
          ))}

          <div className="terminal-line input-line">
            <span className="prompt">&gt;</span>
            <input
              ref={inputRef}
              className="terminal-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help' · Tab to autocomplete"
              aria-label="terminal command input"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
