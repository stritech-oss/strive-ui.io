import classNames from "classnames";
import type { KeyboardEvent, ReactElement, SyntheticEvent } from "react";
import { Spinner } from "../Spinner";
import { ButtonProps } from "./Button.types";

// Keep existing native ButtonProps typing, while link callers receive anchor events.
type ButtonComponent = {
  (props: ButtonProps<HTMLAnchorElement> & { variant: "link"; href: string }): ReactElement;
  (props: ButtonProps): ReactElement;
};

const Button: ButtonComponent = ({
  variant = undefined,
  size = "medium",
  shape = undefined,
  disabled = false,
  children,
  className,
  danger = false,
  icon = undefined,
  iconPosition = "left",
  loading = false,
  loadingIconPosition = "left",
  loadingIcon = undefined,
  loadingIconProps,
  onClick,
  href,
  anchorProps,
  borderless,
  ...rest
}: ButtonProps<HTMLElement>): ReactElement => {
  const generatedClasses = classNames({
    "stc-button": true,
    "stc-keyboard-focusable": true,
    [`stc-button-var--${variant}`]: variant,
    [`stc-button-size--${size}`]: size !== "medium" && size,
    [`stc-button-shape--${shape}`]: shape,
    [`stc-button--danger`]: danger,
    [`stc-button--loading`]: loading,
    [`stc-button__loader--${loadingIconPosition}`]: loadingIconPosition,
    [`stc-button__icon--${iconPosition}`]: iconPosition,
    "stc-button--borderless": borderless,
    ...(className && { [className]: true }),
  });

  const renderLoadingIcon = () => {
    if (loadingIcon) {
      return (
        <span
          className="stc-button__loader"
          aria-hidden={!loading}
        >
          {loadingIcon}
        </span>
      );
    }

    return (
      <span
        className="stc-button__loader"
        hidden={!loading}
      >
        <Spinner
          size={size}
          {...loadingIconProps}
        />
      </span>
    );
  };

  const showLeftLoader = loadingIconPosition === "left";
  const showRightLoader = loadingIconPosition === "right";
  const showRightIcon = iconPosition === "right" && icon;
  const showLeftIcon = iconPosition === "left" && icon;

  const Icon = icon ? <span className="stc-button__icon">{icon}</span> : null;

  const content = (
    <>
      {loading && <span className="stc-off-screen">Loading:</span>}
      {showLeftLoader && renderLoadingIcon()}
      {showLeftIcon && Icon}
      {children}
      {showRightIcon && Icon}
      {showRightLoader && renderLoadingIcon()}
    </>
  );
  const inactive = disabled || loading;

  if (href !== undefined && variant === "link") {
    // Button-only form attributes do not belong on the anchor.
    const linkRest = { ...rest };
    delete linkRest.form;
    delete linkRest.formAction;
    delete linkRest.formEncType;
    delete linkRest.formMethod;
    delete linkRest.formNoValidate;
    delete linkRest.formTarget;
    delete linkRest.name;
    delete linkRest.type;
    delete linkRest.value;

    const blockActivation = (event: SyntheticEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      event.stopPropagation();
    };
    const blockActivationKey = (event: KeyboardEvent<HTMLAnchorElement>) => {
      if (event.key === "Enter" || event.key === " ") blockActivation(event);
    };

    return (
      <a
        {...linkRest}
        {...anchorProps}
        className={classNames(generatedClasses, {
          ...(anchorProps?.className && { [anchorProps.className]: true }),
        })}
        href={inactive ? undefined : (anchorProps?.href ?? href)}
        role={anchorProps?.role ?? rest.role ?? (inactive ? "link" : undefined)}
        tabIndex={inactive ? -1 : (anchorProps?.tabIndex ?? rest.tabIndex)}
        aria-disabled={
          inactive
            ? true
            : (anchorProps?.["aria-disabled"] ?? rest["aria-disabled"])
        }
        aria-busy={
          loading ? true : (anchorProps?.["aria-busy"] ?? rest["aria-busy"])
        }
        onClickCapture={
          inactive
            ? blockActivation
            : (anchorProps?.onClickCapture ?? rest.onClickCapture)
        }
        onAuxClick={
          inactive ? blockActivation : (anchorProps?.onAuxClick ?? rest.onAuxClick)
        }
        onDoubleClick={
          inactive
            ? blockActivation
            : (anchorProps?.onDoubleClick ?? rest.onDoubleClick)
        }
        onKeyDownCapture={
          inactive
            ? blockActivationKey
            : (anchorProps?.onKeyDownCapture ?? rest.onKeyDownCapture)
        }
        onKeyUpCapture={
          inactive
            ? blockActivationKey
            : (anchorProps?.onKeyUpCapture ?? rest.onKeyUpCapture)
        }
        onClick={event => {
          if (inactive) {
            blockActivation(event);
            return;
          }
          onClick?.(event);
          if (!event.isPropagationStopped()) anchorProps?.onClick?.(event);
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...rest}
      className={generatedClasses}
      onClick={onClick}
      disabled={inactive}
      aria-disabled={inactive ? true : rest["aria-disabled"]}
      aria-busy={loading ? true : rest["aria-busy"]}
    >
      {content}
    </button>
  );
};

export default Button;
