import { create } from 'zustand';

export const COLUMNS = {
  FILA: 'Waitlist',
  PRODUZINDO: 'Queue',
  FEEDBACK: 'In-Progress',
  CONCLUIDO: 'Done'
};

export const useCommissionStore = create((set) => ({
  commissions: [],
  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
  
  addCommission: (commission) => set((state) => ({
    commissions: [...state.commissions, { ...commission, id: Date.now().toString() }]
  })),

  editCommission: (id, updatedData) => set((state) => ({
    commissions: state.commissions.map(c => c.id === id ? { ...c, ...updatedData } : c)
  })),
  
  updateCommissionStatus: (id, newStatus) => set((state) => ({
    commissions: state.commissions.map(c => c.id === id ? { ...c, status: newStatus } : c)
  })),
  
  deleteCommission: (id) => set((state) => ({
    commissions: state.commissions.filter(c => c.id !== id)
  }))
}));