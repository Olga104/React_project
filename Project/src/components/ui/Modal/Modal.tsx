import { FC, ReactNode } from "react";
import IconClose from "../../../../assets/svg/icon-close.svg?react";
import "./Modal.css"

interface IModalProps {
  children: ReactNode,
  onClose: () => void,
  className?: string,
  classNameModal?: string,
}

export const Modal: FC<IModalProps> = ({
  children,
  onClose,
  className = "",
  classNameModal = ""
}) => {
  return (
    <div className={`modal-overlay ${classNameModal}`} onClick={onClose}>
      <div className={`modal-content ${className}`} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <IconClose width={24} height={24} />
        </button>
        {children}
      </div>
    </div >
  )
}