// UserPromptSubmit hook: warns when the current chat's context is getting large.
// Reads only the tail of the transcript and prints nothing while the chat is small.
const fs = require('fs');

const WARN = 120000;   // tokens: suggest a new chat
const URGENT = 180000; // tokens: strongly suggest a new chat

let raw = '';
process.stdin.on('data', (d) => (raw += d));
process.stdin.on('end', () => {
  try {
    const p = JSON.parse(raw).transcript_path;
    if (!p || !fs.existsSync(p)) return;
    const size = fs.statSync(p).size;
    const len = Math.min(size, 400000);
    const buf = Buffer.alloc(len);
    const fd = fs.openSync(p, 'r');
    fs.readSync(fd, buf, 0, len, size - len);
    fs.closeSync(fd);
    const lines = buf.toString('utf8').split('\n').reverse();
    let tokens = 0;
    for (const line of lines) {
      const i = line.indexOf('"usage"');
      if (i < 0) continue;
      try {
        const u = JSON.parse(line).message.usage;
        tokens = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
        if (tokens) break;
      } catch (e) {}
    }
    if (tokens < WARN) return;
    const k = Math.round(tokens / 1000);
    const msg = tokens >= URGENT
      ? `Chat is very long (~${k}k tokens). Start a new chat now to save tokens; context is saved in the skills.`
      : `Chat is getting long (~${k}k tokens). Consider starting a new chat soon.`;
    process.stdout.write(JSON.stringify({
      systemMessage: msg,
      hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: msg + ' Mention this to the user in one line.' },
    }));
  } catch (e) {}
});
