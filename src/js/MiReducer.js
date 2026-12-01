import { TYPES } from './type.js';

export const initialState = {
  logged: false,
  usuario: null
};

export function miReducer(state = initialState, action) {
  switch (action.type) {
    case TYPES.LOGIN:
      return {
        ...state,
        logged: true,
        usuario: action.payload.usuario
      };
    case TYPES.LOGOUT:
      return {
        ...state,
        logged: false,
        usuario: null
      };
    default:
      return state;
  }
}