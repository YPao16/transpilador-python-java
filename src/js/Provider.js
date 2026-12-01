import { miReducer, initialState } from './MiReducer.js';
import { TYPES } from './type.js';

const STORAGE_KEY = 'transpilador_sesion_usuario';

function inicio() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  if (guardado) {
    return {
      logged: true,
      usuario: guardado
    };
  }
  return initialState;
}

class Provider {
  constructor() {
    this.state = inicio();
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((listener) => listener(this.state));
  }

  dispatch(action) {
    this.state = miReducer(this.state, action);
    if (action.type === TYPES.LOGIN && this.state.usuario) {
      localStorage.setItem(STORAGE_KEY, this.state.usuario);
    } else if (action.type === TYPES.LOGOUT) {
      localStorage.removeItem(STORAGE_KEY);
    }
    this.notify();
  }

  login({ usuario }) {
    this.dispatch({
      type: TYPES.LOGIN,
      payload: { usuario }
    });
  }

  cerrar_sesion() {
    this.dispatch({
      type: TYPES.LOGOUT
    });
  }
}

const provider = new Provider();
export default provider;