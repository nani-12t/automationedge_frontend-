import { create } from "zustand";

const useFavouritesStore = create((set) => ({
  favourites: [],

  addFavourite: (player) => {
    set((state) => {
      const alreadyAdded = state.favourites.find((p) => p.id === player.id);
      if (alreadyAdded) {
        return state;
      }
      return { favourites: [...state.favourites, player] };
    });
  },

  removeFavourite: (playerId) => {
    set((state) => ({
      favourites: state.favourites.filter((p) => p.id !== playerId),
    }));
  },

  isFavourite: (playerId) => {
  },
}));

export default useFavouritesStore;
