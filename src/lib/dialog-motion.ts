export function cancelDialogClosing(dialog: HTMLDialogElement): void {
  dialog.removeAttribute("data-closing");
}

export async function closeDialogSmoothly(
  dialog: HTMLDialogElement
): Promise<void> {
  if (!dialog.open || dialog.hasAttribute("data-closing")) {
    return;
  }

  dialog.setAttribute("data-closing", "");

  const animations =
    typeof dialog.getAnimations === "function"
      ? dialog.getAnimations({ subtree: true })
      : [];

  if (animations.length > 0) {
    await Promise.race([
      Promise.allSettled(animations.map((animation) => animation.finished)),
      new Promise<void>((resolve) => {
        setTimeout(resolve, 350);
      }),
    ]);
  }

  if (!dialog.isConnected || !dialog.hasAttribute("data-closing")) {
    return;
  }

  dialog.removeAttribute("data-closing");
  if (dialog.open) {
    dialog.close();
  }
}
