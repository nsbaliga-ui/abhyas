import { Download, Upload, RotateCcw, Sparkles, ExternalLink } from 'lucide-react';
import { useRef, useState } from 'react';
import { askGemini, DEFAULT_MODEL, friendlyError } from '../lib/gemini';
import { defaultState, exportBackup, importBackup, replaceState, today, update, useAppState, type Settings } from '../lib/store';
import { downloadFile } from '../lib/util';
import { Seg, Switch, TopBar, useToast } from '../components/ui';

export function SettingsPage() {
  const s = useAppState();
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => update((st) => { st.settings[k] = v; });

  const [keyDraft, setKeyDraft] = useState('');
  const [testing, setTesting] = useState(false);
  const [showAdv, setShowAdv] = useState(false);
  const hasKey = !!s.settings.geminiKey;

  const testKey = async (key: string) => {
    setTesting(true);
    try {
      await askGemini(key, s.settings.geminiModel, 'Reply with just the word OK.', [{ role: 'user', text: 'Test' }]);
      toast('Gemini is working!');
      return true;
    } catch (e) {
      toast(friendlyError(e).text);
      return false;
    } finally {
      setTesting(false);
    }
  };

  const saveKey = async () => {
    const k = keyDraft.trim();
    if (!k) return;
    set('geminiKey', k);
    setKeyDraft('');
    await testKey(k);
  };

  const restore = async (f: File) => {
    const text = await f.text();
    if (!confirm('This will REPLACE all progress on this device with the backup. Continue?')) return;
    toast(importBackup(text) ? 'Backup restored!' : 'That file is not an Abhyas backup.');
  };

  return (
    <div style={{ maxWidth: 720 }}>
      <TopBar title="Settings" />
      <div className="card stack">
        <div className="row">
          <div style={{ flex: 1 }}><strong>Theme</strong><div className="small muted">Light or dark colours</div></div>
          <Seg value={s.settings.theme} onChange={(v) => set('theme', v)} options={[{ v: 'light', label: 'Light' }, { v: 'dark', label: 'Dark' }, { v: 'system', label: 'Auto' }]} />
        </div>
        <div className="row">
          <div style={{ flex: 1 }}><strong>Text size</strong></div>
          <Seg value={s.settings.textSize} onChange={(v) => set('textSize', v)} options={[{ v: 'normal', label: 'Normal' }, { v: 'large', label: 'Large' }]} />
        </div>
        <div className="row">
          <div style={{ flex: 1 }}><strong>Questions per practice</strong><div className="small muted">How many questions in one practice session</div></div>
          <Seg value={s.settings.sessionLength} onChange={(v) => set('sessionLength', v)} options={[10, 20, 30].map((v) => ({ v, label: String(v) }))} />
        </div>
        <div className="row">
          <div style={{ flex: 1 }}><strong>Sounds</strong><div className="small muted">Chimes for right and wrong answers</div></div>
          <Switch checked={s.settings.sound} onChange={(v) => set('sound', v)} label="Sounds" />
        </div>
        <div className="row">
          <div style={{ flex: 1 }}><strong>Animations</strong><div className="small muted">Movement and effects</div></div>
          <Switch checked={s.settings.animations} onChange={(v) => set('animations', v)} label="Animations" />
        </div>
        <div className="row">
          <div style={{ flex: 1 }}><strong>Break reminder</strong><div className="small muted">Reminds you to rest your eyes</div></div>
          <Seg value={s.settings.breakMinutes} onChange={(v) => set('breakMinutes', v)} options={[{ v: 0, label: 'Off' }, { v: 30, label: '30 min' }, { v: 45, label: '45 min' }, { v: 60, label: '60 min' }]} />
        </div>
      </div>

      <div className="card section stack">
        <div>
          <h3><Sparkles size={18} style={{ verticalAlign: '-3px' }} /> Gemini helper (for parents)</h3>
          <p className="small muted">Powers the <strong>Help me understand</strong> button on questions. Needs internet. Uses your own free Gemini key, which is saved on this device only (not in backup files). Add it on each device.</p>
        </div>
        {hasKey ? (
          <div className="actions" style={{ marginTop: 0 }}>
            <span className="chip good">Key saved ••••{s.settings.geminiKey.slice(-4)}</span>
            <button className="btn" disabled={testing} onClick={() => void testKey(s.settings.geminiKey)}>{testing ? 'Testing…' : 'Test'}</button>
            <button className="btn danger" onClick={() => { if (confirm('Remove the Gemini key from this device?')) set('geminiKey', ''); }}>Remove key</button>
          </div>
        ) : (
          <>
            <ol className="small" style={{ margin: 0, paddingLeft: 20 }}>
              <li>Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey <ExternalLink size={13} style={{ verticalAlign: '-2px' }} /></a> and sign in with your Google account.</li>
              <li>Click <strong>Create API key</strong>, then copy the key.</li>
              <li>Paste it below and press <strong>Save</strong>.</li>
            </ol>
            <form className="tutor-input" onSubmit={(e) => { e.preventDefault(); void saveKey(); }}>
              <input type="password" autoComplete="off" value={keyDraft} onChange={(e) => setKeyDraft(e.target.value)} placeholder="Paste Gemini key here" />
              <button className="btn primary" type="submit" disabled={!keyDraft.trim() || testing}>Save</button>
            </form>
          </>
        )}
        <div>
          <button className="btn small ghost" onClick={() => setShowAdv(!showAdv)}>{showAdv ? 'Hide' : 'Advanced'}</button>
          {showAdv && (
            <div className="row" style={{ marginTop: 8 }}>
              <div style={{ flex: 1 }}><strong>Model</strong><div className="small muted">Leave as {DEFAULT_MODEL} unless Claude tells you to change it.</div></div>
              <input className="tutor-input" style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)', font: 'inherit', width: 220 }}
                value={s.settings.geminiModel} onChange={(e) => set('geminiModel', e.target.value.trim() || DEFAULT_MODEL)} />
            </div>
          )}
        </div>
      </div>

      <div className="card section stack">
        <div>
          <h3>Backup & move to another device</h3>
          <p className="small muted">Progress is saved on this device only. To move it to the laptop or tablet, save a backup file here and restore it on the other device.</p>
        </div>
        <div className="actions" style={{ marginTop: 0 }}>
          <button className="btn" onClick={() => downloadFile(`abhyas-backup-${today()}.json`, exportBackup())}><Download size={18} /> Save backup file</button>
          <button className="btn" onClick={() => fileRef.current?.click()}><Upload size={18} /> Restore from backup</button>
          <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void restore(f); e.target.value = ''; }} />
        </div>
      </div>

      <div className="card section stack">
        <div>
          <h3>Start again</h3>
          <p className="small muted">Clears all progress, mistakes and scores on this device. Your own questions and settings are kept.</p>
        </div>
        <div>
          <button className="btn danger" onClick={() => {
            if (!confirm('Really clear all progress? This cannot be undone (unless you saved a backup).')) return;
            const fresh = defaultState();
            replaceState({ ...fresh, settings: s.settings, customQuestions: s.customQuestions, studyingNow: s.studyingNow });
            toast('Progress cleared.');
          }}><RotateCcw size={18} /> Clear progress</button>
        </div>
      </div>
      <p className="small muted center section">Abhyas · version 0.2</p>
    </div>
  );
}
