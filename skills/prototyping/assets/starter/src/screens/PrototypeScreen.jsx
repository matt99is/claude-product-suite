import { Button, Panel } from '../components/index.js';

/** Replaceable starter screen that proves the standard interaction boundaries. */
export function PrototypeScreen({ content, state, onStart, onComplete, onReset }) {
  const action = state.step === 'overview'
    ? <Button onClick={onStart}>{content.actions.start}</Button>
    : state.step === 'active'
      ? <Button onClick={onComplete}>{content.actions.complete}</Button>
      : <Button onClick={onReset}>{content.actions.reset}</Button>;

  return (
    <main className="prototype-shell">
      <header className="prototype-header">
        <p className="prototype-eyebrow">{content.eyebrow}</p>
        <h1 className="prototype-title">{content.title}</h1>
        <p className="prototype-description">{content.description}</p>
      </header>

      <Panel>
        <h2>Example state: {state.step}</h2>
        <p>Replace this content and state machine with the approved prototype flow.</p>
        <div className="prototype-actions">{action}</div>
      </Panel>
    </main>
  );
}
