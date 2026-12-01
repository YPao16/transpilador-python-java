export function aplicarRutas(state, { authView, transpiladorView, usuarioActivoEl }) {
  if (state.logged && state.usuario) {
    authView.classList.add('hidden');
    transpiladorView.classList.remove('hidden');
    usuarioActivoEl.textContent = `Sesión iniciada como: ${state.usuario}`;
  } else {
    transpiladorView.classList.add('hidden');
    authView.classList.remove('hidden');
    usuarioActivoEl.textContent = '';
  }
}