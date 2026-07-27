export function createInitialPrototypeState() {
  return { step: 'overview' };
}

export function transitionPrototype(state, action) {
  switch (action.type) {
    case 'start':
      return { ...state, step: 'active' };
    case 'complete':
      return { ...state, step: 'complete' };
    case 'reset':
      return createInitialPrototypeState();
    default:
      return state;
  }
}
