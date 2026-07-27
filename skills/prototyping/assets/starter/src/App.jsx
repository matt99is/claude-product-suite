import { useReducer } from 'react';
import { createInitialPrototypeState, transitionPrototype } from './app/prototypeState.js';
import { prototypeContent } from './data/prototypeData.js';
import { PrototypeScreen } from './screens/PrototypeScreen.jsx';

/** Composition root for the starter's replaceable demonstration journey. */
export function App() {
  const [state, dispatch] = useReducer(
    transitionPrototype,
    undefined,
    createInitialPrototypeState,
  );

  return (
    <PrototypeScreen
      content={prototypeContent}
      state={state}
      onStart={() => dispatch({ type: 'start' })}
      onComplete={() => dispatch({ type: 'complete' })}
      onReset={() => dispatch({ type: 'reset' })}
    />
  );
}
