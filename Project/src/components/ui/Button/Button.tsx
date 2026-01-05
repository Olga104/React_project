import { FC, HTMLAttributes } from "react";
import { Loader } from "../Loader/Loader";
import "./Button.css"

interface IButtonProps extends HTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  isDisabled?: boolean;
  kind?: "primary" | "secondary";
  type?: "submit" | "reset" | "button";
  className?: string;
};

export const Button: FC<IButtonProps> = ({
  children,
  isLoading,
  isDisabled = isLoading,
  className,
  kind = "primary",
  type,
  ...props
}) => {
  return (
    <button
      disabled={isDisabled}
      type={type}
      className={`button ${className}`}
      data-kind={kind}
      {...props}
    >
      {isLoading ? <Loader /> : children}
    </button>
  )
}