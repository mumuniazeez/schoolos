"use client";
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type DialogContextValue = {
  openCreateAcademicSessionModal: boolean;
  setOpenCreateAcademicSessionModal: (open: boolean) => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

export const useDialogContext = () => {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error("useDialogContext must be used within DialogProvider");
  }
  return ctx;
};

const DialogProvider = ({ children }: { children: ReactNode }) => {
  const [openCreateAcademicSessionModal, setOpenCreateAcademicSessionModal] =
    useState(true);

  return (
    <DialogContext.Provider
      value={{
        openCreateAcademicSessionModal,
        setOpenCreateAcademicSessionModal,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
};

export default DialogProvider;
