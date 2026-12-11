// Stub for Framer's edit-mode editor bar. The published mirror never runs the
// Framer editor, but main.mjs still `await import()`s this module; a 404 here
// rejects mid-hydration and can leave the page stuck at opacity:0. Returning a
// no-op component makes the import resolve cleanly.
// ponytail: null component is all the render chain needs; no editor UI on a static mirror.
export function createEditorBar() {
  return function EditorBar() { return null; };
}
export default { createEditorBar };
