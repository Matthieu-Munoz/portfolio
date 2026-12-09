"use client";

import { useCallback, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import { useAppContext } from "../../context/state";
import { ProjectInfo } from "./ProjectInfo";

export function Modal() {
  const { app } = useAppContext();
  const { modalOpened, modalComponent, toggleModal } = app;

  const handleModalClose = useCallback(() => {
    toggleModal("");
  }, [toggleModal]);

  useEffect(() => {
    if (!modalOpened) return;
    const handleKeyDown = (evt: KeyboardEvent) => {
      if (evt.key === "Escape") {
        handleModalClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpened, handleModalClose]);

  if (!modalOpened) {
    return null;
  }

  return (
    <>
      <div className="modal" role="dialog" aria-modal="true" tabIndex={-1}>
        <IoClose
          className="modal__close"
          role="button"
          tabIndex={0}
          aria-label="Close modal"
          onClick={handleModalClose}
          onKeyDown={(evt) => {
            if (evt.key === "Enter" || evt.key === " ") {
              evt.preventDefault();
              handleModalClose();
            }
          }}
        />
        {modalComponent === "projectinfo" && <ProjectInfo />}
      </div>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: backdrop click dismisses modal */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape key dismisses modal via window listener */}
      <div id="modal_background" onClick={handleModalClose} />
    </>
  );
}
