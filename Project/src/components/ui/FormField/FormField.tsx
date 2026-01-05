import { FC, ReactNode } from "react";
import "./FormField.css"

interface IFormFieldProps {
  children: ReactNode,
  className: string,
};

export const FormField: FC<IFormFieldProps> = ({
  children,
  className = '',
}) => {
  return (
    <label className={`form-field ${className}`}>
      {children}
    </label>
  )
}