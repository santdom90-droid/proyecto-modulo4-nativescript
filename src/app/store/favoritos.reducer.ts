export interface FavoritosState {
  items: string[];
}

export const initialState: FavoritosState = {
  items: [],
};

export type FavoritosAction =
  | { type: 'AGREGAR_FAVORITO'; payload: string }
  | { type: 'ELIMINAR_FAVORITO'; payload: string };

export function favoritosReducer(
  state: FavoritosState = initialState,
  action: FavoritosAction
): FavoritosState {
  switch (action.type) {
    case 'AGREGAR_FAVORITO':
      return { ...state, items: [...state.items, action.payload] };
    case 'ELIMINAR_FAVORITO':
      return {
        ...state,
        items: state.items.filter((item) => item !== action.payload),
      };
    default:
      return state;
  }
}
