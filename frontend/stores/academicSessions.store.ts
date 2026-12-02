import { AcademicSessionResponseDto } from "@/lib/api";
import { create } from "zustand";

interface ModelStore {
  academicSessions: AcademicSessionResponseDto[];
  setAcademicSessions: (models: AcademicSessionResponseDto[]) => void;
  updateAcademicSession: (
    id: string,
    session: Partial<AcademicSessionResponseDto>,
  ) => void;
  deleteAcademicSession: (id: string) => void;
}

export const useModelStore = create<ModelStore>()((set) => ({
  academicSessions: [],
  setAcademicSessions: (models) => set({ academicSessions: models }),
  updateAcademicSession: (id, session) =>
    set((state) => ({
      academicSessions: state.academicSessions.map((s) =>
        s.id === id ? { ...s, ...session } : s,
      ),
    })),
  deleteAcademicSession: (id) =>
    set((state) => ({
      academicSessions: state.academicSessions.filter((a) => a.id !== id),
    })),
}));
