import { Download, Upload, RotateCcw } from 'lucide-react';
import { useRef } from 'react';
import { defaultState, exportBackup, importBackup, replaceState, today, update, useAppState, type Settings } from '../lib/store';
import { downloadFile } from '../lib/util';
import { Seg, Switch, TopBar, useToast } from '../components/ui';

export function SettingsPage() {
  const s = useAppState();
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => update((st) => { st.settings[k] = v; });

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
      <p className="small muted center section">Abhyas · version 0.3 · updated {new Date(__BUILD_TIME__).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</p>
    </div>
  );
}
