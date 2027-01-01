import React from 'react';
import {getFollowUpReasons} from '../../data/followUpRule.js';

export function WorkspaceHome({workspace, participants=[], programs=[], completions=[], onNavigateTab, onOpenAddParticipant, onOpenCreateProgram, onSelectParticipant}) {
  const active = participants.filter(p => p.enrollmentStatus === 'active' && !p.archived);
  const followup = active.filter(p => getFollowUpReasons(p).length > 0);
  const completed = completions.filter(c => c.status === 'completed').length;
  const steps = [
    {n:'01', title:'Create your plan', description:'Start with a template or build your own daily actions.', action:'Open programme builder', done:programs.length>0, run:onOpenCreateProgram},
    {n:'02', title:'Add the right client', description:'Check their details before assigning a programme.', action:'Add a client', done:participants.length>0, run:onOpenAddParticipant},
    {n:'03', title:'Assign and review', description:'Open a client record to assign a plan and review their progress.', action:'View clients', done:active.some(p=>p.currentProgramId), run:()=>onNavigateTab('participants')}
  ];
  return <div className="cl-home">
    <div className="cl-page-heading"><div><p className="cl-eyebrow">YOUR PRACTICE, IN FOCUS</p><h1>Practice overview</h1><p>A clear next step for every client.</p></div><button className="cl-primary" onClick={onOpenAddParticipant}>+ Add client</button></div>
    <div className="cl-sandbox-note"><span className="cl-dot"/><span>Synthetic workspace</span><span>Explore with demo records. No real messages are sent.</span></div>
    <div className="cl-metrics" aria-label="Practice summary"><div><span>Active clients</span><strong>{active.length}</strong><small>Currently enrolled</small></div><div><span>Needs a follow-up</span><strong>{followup.length}</strong><small>Below 60% or 3+ days inactive</small></div><div><span>Recorded completions</span><strong>{completed}<em> / {completions.length}</em></strong><small>Completed / all recorded check-ins</small></div></div>
    <div className="cl-home-grid"><section className="cl-panel"><div className="cl-section-heading"><div><p className="cl-eyebrow">START HERE</p><h2>From plan to daily action</h2></div><span className="cl-quiet">Product walkthrough</span></div><ol className="cl-setup-steps">{steps.map(s=><li key={s.n}><span className="cl-step-number">{s.n}</span><div><h3>{s.title}</h3><p>{s.description}</p><button className="cl-link" onClick={s.run}>{s.action} <span aria-hidden="true">↗</span></button></div></li>)}</ol><div className="cl-panel-foot">Clinical decisions stay with the treating practitioner. This walkthrough teaches the app controls only.</div></section>
    <section className="cl-panel"><div className="cl-section-heading"><div><p className="cl-eyebrow">YOUR NEXT ACTION</p><h2>Follow-up queue</h2></div><span className="cl-count">{followup.length}</span></div><div className="cl-client-list">{followup.length ? followup.map(p=><button key={p.id} className="cl-client-row" onClick={()=>onSelectParticipant(p)}><span className="cl-avatar">{p.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</span><span><strong>{p.name}</strong><small>{getFollowUpReasons(p).join('. ')}</small></span><span aria-hidden="true">↗</span></button>):<p className="cl-empty">No follow-ups flagged by the demo rules.</p>}</div><button className="cl-panel-link" onClick={()=>onNavigateTab('participants')}>View all clients <span>→</span></button><div className="cl-panel-foot">Operational flags, not clinical risk scores. Review each client's context.</div></section></div>
    <section className="cl-workout-invite"><div><p className="cl-eyebrow">NEW IN YOUR WORKSPACE</p><h2>One plan. Every set recorded.</h2><p>Build a practitioner-authored gym session. Keep target sets, reps and weights separate from the client's actuals.</p></div><button className="cl-primary" onClick={()=>onNavigateTab('gym')}>Open gym workspace →</button></section>
    <div className="cl-bottom-note"><strong>{workspace?.name || 'Your practice'}</strong><span>Demo data stays in this browser unless a separate backend is configured.</span></div>
  </div>;
}
