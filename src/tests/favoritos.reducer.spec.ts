import { favoritosReducer, initialState } from '../app/store/favoritos.reducer';

describe('favoritosReducer', () => {
  it('debe retornar el estado inicial por defecto', () => {
    const action = { type: 'DESCONOCIDA' } as any;
    const state = favoritosReducer(undefined, action);
    expect(state).toEqual(initialState);
  });

  it('debe agregar un elemento cuando se despacha AGREGAR_FAVORITO', () => {
    const state = favoritosReducer(initialState, {
      type: 'AGREGAR_FAVORITO',
      payload: 'Artículo NativeScript',
    });
    expect(state.items.length).toBe(1);
    expect(state.items).toContain('Artículo NativeScript');
  });

  it('debe eliminar un elemento cuando se despacha ELIMINAR_FAVORITO', () => {
    const estadoPrevio = { items: ['Artículo NativeScript', 'Guía Redux'] };
    const state = favoritosReducer(estadoPrevio, {
      type: 'ELIMINAR_FAVORITO',
      payload: 'Artículo NativeScript',
    });
    expect(state.items.length).toBe(1);
    expect(state.items).not.toContain('Artículo NativeScript');
  });
});
