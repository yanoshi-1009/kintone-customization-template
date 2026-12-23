// Dialog, notification and loading APIs missing from the types of @kintone/dts-gen.
// Remove this file once @kintone/dts-gen declares them.
declare namespace kintone {
  type DialogAction = "OK" | "CANCEL" | "CLOSE";

  interface DialogButtons {
    title?: string;
    showOkButton?: boolean;
    okButtonText?: string;
    showCancelButton?: boolean;
    cancelButtonText?: string;
    showCloseButton?: boolean;
  }

  interface ConfirmConfig extends DialogButtons {
    body?: string;
  }

  interface DialogConfig extends DialogButtons {
    body?: Element;
    beforeClose?: (action: DialogAction) => unknown;
  }

  interface Dialog {
    show: () => Promise<DialogAction | "FUNCTION">;
    close: () => void;
  }

  type NotificationType = "ERROR" | "SUCCESS" | "INFO";

  type LoadingState = "VISIBLE" | "HIDDEN";

  function showNotification(
    type: NotificationType,
    message: string
  ): Promise<void>;
  function showLoading(state: LoadingState): Promise<void>;
  function showConfirmDialog(config: ConfirmConfig): Promise<DialogAction>;
  function createDialog(config: DialogConfig): Promise<Dialog>;

  namespace mobile {
    function showNotification(
      type: NotificationType,
      message: string
    ): Promise<void>;
    function showLoading(state: LoadingState): Promise<void>;
    function showConfirmBottomSheet(
      config: ConfirmConfig
    ): Promise<DialogAction>;
    function createBottomSheet(config: DialogConfig): Promise<Dialog>;
  }
}
