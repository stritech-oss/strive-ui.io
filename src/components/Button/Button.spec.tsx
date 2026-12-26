import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import Button from "./Button";
import userEvent from "@testing-library/user-event";
import type { MouseEvent } from "react";

test("should render the button with the correct content", () => {
  render(<Button>Click me</Button>);
  const button = screen.getByRole("button", { name: /Click me/i });
  expect(button).toBeInTheDocument();
});

test("should call the onClick function when clicked", async () => {
  const onClick = jest.fn();
  render(<Button onClick={onClick}>Click me</Button>);
  const button = screen.getByRole("button", { name: /Click me/i });
  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
});

test("should render a disabled button when disabled prop is true", async () => {
  const { container } = render(<Button disabled>Click me</Button>);
  const button = container.getElementsByTagName("button")[0];
  expect(button.disabled).toBe(true);
});

test("should not call the onClick function when disabled", async () => {
  const onClick = jest.fn();
  render(
    <Button
      onClick={onClick}
      disabled
    >
      Click me
    </Button>
  );
  const button = screen.getByRole("button", { name: /Click me/i });
  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(0);
});

test("should render a loading spinner when loading", async () => {
  const { container } = render(<Button loading>Click me</Button>);
  const spinner = container.getElementsByClassName("stc-button__loader")[0];
  expect(spinner).toBeInTheDocument();
});

test("should render custom loading icon with correct position when custom icon is passed", async () => {
  const { container } = render(
    <Button
      loading
      loadingIcon={<span className="icon" />}
    >
      Click me
    </Button>
  );
  const icon = container.getElementsByClassName("icon")[0];
  expect(icon).toBeInTheDocument();
  const button = container.getElementsByClassName(
    "stc-button__loader--left"
  )[0];
  expect(button).toBeInTheDocument();

  const { container: container2 } = render(
    <Button
      loading
      loadingIcon={<span className="icon" />}
      loadingIconPosition="right"
    >
      Click me
    </Button>
  );
  const icon2 = container2.getElementsByClassName("icon")[0];
  expect(icon2).toBeInTheDocument();
});

test("should render custom icon correctly in the right position", async () => {
  const { container } = render(
    <Button icon={<span className="icon" />}>Click me</Button>
  );
  const icon = container.getElementsByClassName("icon")[0];
  expect(icon).toBeInTheDocument();
  const button = container.getElementsByClassName("stc-button__icon--left")[0];
  expect(button).toBeInTheDocument();

  const { container: container2 } = render(
    <Button
      icon={<span className="icon" />}
      iconPosition="right"
    >
      Click me
    </Button>
  );
  const icon2 = container2.getElementsByClassName("icon")[0];
  expect(icon2).toBeInTheDocument();
  const button2 = container2.getElementsByClassName(
    "stc-button__icon--right"
  )[0];
  expect(button2).toBeInTheDocument();
});

test("should render a danger button when danger prop is true", async () => {
  const { container } = render(<Button danger>Click me</Button>);
  const button = container.getElementsByClassName("stc-button--danger")[0];
  expect(button).toBeInTheDocument();
});

test("should render a button with the correct size", async () => {
  const { container } = render(<Button size="small">Click me</Button>);
  const button = container.getElementsByClassName("stc-button-size--small")[0];
  expect(button).toBeInTheDocument();

  const { container: container2 } = render(
    <Button size="large">Click me</Button>
  );
  const button2 = container2.getElementsByClassName(
    "stc-button-size--large"
  )[0];
  expect(button2).toBeInTheDocument();
});

test("should render a button with the correct shape", async () => {
  const { container } = render(<Button shape="pill">Click me</Button>);
  const button = container.getElementsByClassName("stc-button-shape--pill")[0];
  expect(button).toBeInTheDocument();

  const { container: container2 } = render(
    <Button shape="circle">Click me</Button>
  );
  const button2 = container2.getElementsByClassName(
    "stc-button-shape--circle"
  )[0];
  expect(button2).toBeInTheDocument();
});

test("should render a button with the correct variant", async () => {
  const { container } = render(<Button variant="primary">Click me</Button>);
  const button = container.getElementsByClassName("stc-button-var--primary")[0];
  expect(button).toBeInTheDocument();

  const { container: container2 } = render(
    <Button variant="dashed">Click me</Button>
  );
  const button2 = container2.getElementsByClassName(
    "stc-button-var--dashed"
  )[0];
  expect(button2).toBeInTheDocument();

  const { container: container3 } = render(
    <Button variant="text">Click me</Button>
  );
  const button3 = container3.getElementsByClassName("stc-button-var--text")[0];
  expect(button3).toBeInTheDocument();

  const { container: container4 } = render(
    <Button variant="link">Click me</Button>
  );
  const button4 = container4.getElementsByClassName("stc-button-var--link")[0];
  expect(button4).toBeInTheDocument();
});

test("loading button is disabled, busy, and cannot be activated", async () => {
  const onClick = jest.fn();
  const user = userEvent.setup();
  const { rerender } = render(
    <Button loading onClick={onClick} aria-disabled={false} aria-busy={false}>
      Save
    </Button>,
  );
  const button = screen.getByRole("button", { name: /Save/i });
  expect(button).toBeDisabled();
  expect(button).toHaveAttribute("aria-disabled", "true");
  expect(button).toHaveAttribute("aria-busy", "true");
  await user.click(button);
  await user.tab();
  await user.keyboard("{Enter} ");
  expect(onClick).not.toHaveBeenCalled();
  rerender(<Button onClick={onClick}>Save</Button>);
  expect(screen.getByRole("button", { name: "Save" })).toBeEnabled();
  await user.click(screen.getByRole("button", { name: "Save" }));
  expect(onClick).toHaveBeenCalledTimes(1);
});

test("link variant with href is a single styled anchor that preserves accessible attributes and click handlers", async () => {
  const onClick = jest.fn();
  const onAnchorClick = jest.fn((event: MouseEvent<HTMLAnchorElement>) => event.preventDefault());
  const user = userEvent.setup();
  const { container } = render(
    <Button
      variant="link"
      href="#docs"
      aria-label="Read the documentation"
      aria-describedby="link-help"
      className="custom-button"
      onClick={onClick}
      anchorProps={{
        className: "custom-anchor",
        target: "_blank",
        rel: "noreferrer",
        onClick: onAnchorClick,
      }}
    >
      Documentation
    </Button>,
  );
  const link = screen.getByRole("link", { name: "Read the documentation" });
  expect(link).toHaveAttribute("href", "#docs");
  expect(link).toHaveAttribute("aria-describedby", "link-help");
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noreferrer");
  expect(link).toHaveClass("stc-button", "stc-button-var--link", "custom-button", "custom-anchor");
  expect(container.querySelector("a button")).toBeNull();
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  await user.tab();
  expect(link).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onAnchorClick).toHaveBeenCalledTimes(1);
  await user.click(link);
  expect(onClick).toHaveBeenCalledTimes(2);
  expect(onAnchorClick).toHaveBeenCalledTimes(2);
});

test.each(["loading", "disabled"] as const)(
  "%s link has no navigation or activation and resumes when enabled",
  async state => {
    const onClick = jest.fn();
    const onAnchorClick = jest.fn((event: MouseEvent<HTMLAnchorElement>) => event.preventDefault());
    const onClickCapture = jest.fn();
    const onKeyDown = jest.fn();
    const user = userEvent.setup();
    const props = {
      variant: "link" as const,
      href: "#docs",
      onClick,
      anchorProps: {
        onClick: onAnchorClick,
        onClickCapture,
        onKeyDown,
        tabIndex: 0,
        "aria-disabled": false,
      },
    };
    const { rerender } = render(<Button {...props} {...{ [state]: true }}>Details</Button>);
    const link = screen.getByRole("link", { name: /Details/i });
    expect(link).not.toHaveAttribute("href");
    expect(link).toHaveAttribute("aria-disabled", "true");
    expect(link).toHaveAttribute("tabindex", "-1");
    if (state === "loading") expect(link).toHaveAttribute("aria-busy", "true");
    await user.tab();
    expect(link).not.toHaveFocus();
    fireEvent.keyDown(link, { key: "Enter" });
    fireEvent.keyDown(link, { key: " " });
    expect(onKeyDown).not.toHaveBeenCalled();
    await user.click(link);
    expect(onClick).not.toHaveBeenCalled();
    expect(onAnchorClick).not.toHaveBeenCalled();
    expect(onClickCapture).not.toHaveBeenCalled();
    rerender(<Button {...props}>Details</Button>);
    const active = screen.getByRole("link", { name: "Details" });
    expect(active).toHaveAttribute("href", "#docs");
    expect(active).toHaveAttribute("tabindex", "0");
    await user.click(active);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onAnchorClick).toHaveBeenCalledTimes(1);
    expect(onClickCapture).toHaveBeenCalledTimes(1);
  },
);
