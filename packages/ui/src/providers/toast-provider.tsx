// Credits: https://codesandbox.io/p/sandbox/radix-toast-stack-dpfx5f

import { Box } from "@/components/box";
import { Heading } from "@/components/heading";
import { IconButton } from "@/components/icon-button";
import { Text } from "@/components/text";
import { theme } from "@/theme";
import { toastCard, toastRoot, toastViewport } from "@/theme/styles/toast.css";
import * as ToastPrimitives from "@radix-ui/react-toast";
import * as React from "react";

type Toast = {
  title?: string;
  description: string;
  status: "default" | "error" | "success";
  action?: React.ReactNode;
} & ToastPrimitives.ToastProps;

type AddToastPayload = Omit<Toast, "status">;

type ToastContextProps = ((payload: AddToastPayload) => void) & {
  error: (payload: AddToastPayload) => void;
  success: (payload: AddToastPayload) => void;
};

const defaultContext: ToastContextProps = Object.assign(
  () => {
    console.error("Must be called within a ToastProvider");
  },
  {
    success: () => {
      console.error("Must be called within a ToastProvider");
    },
    error: () => {
      console.error("Must be called within a ToastProvider");
    },
  },
);

const ToastContext = React.createContext(defaultContext);

export const useToast = () => React.useContext(ToastContext) ?? defaultContext;

type ToastContextImplProps = {
  toastElementsMapRef: React.RefObject<Map<string, HTMLLIElement> | null>;
  sortToasts: () => void;
};

const toastElementsMapRef = React.createRef<Map<string, HTMLLIElement>>();

const defaultToastImpl: ToastContextImplProps = {
  toastElementsMapRef,
  sortToasts: () => {},
};

const ToastContextImpl = React.createContext(defaultToastImpl);

const ANIMATION_OUT_DURATION = 350;

export const ToastProvider = ({
  children,
  ...props
}: Omit<ToastPrimitives.ToastProviderProps, "swipeDirection">) => {
  const [toasts, setToasts] = React.useState<Map<string, Toast>>(new Map());
  const toastElementsMapRef = React.useRef<Map<string, HTMLLIElement>>(
    new Map(),
  );
  const viewportRef = React.useRef<HTMLOListElement>(null);

  const sortToasts = React.useCallback(() => {
    const toastElements = Array.from(toastElementsMapRef.current).reverse();
    const heights: number[] = [];

    toastElements.forEach(([, toast], index) => {
      if (!toast) return;
      const height = toast.clientHeight;
      heights.push(height);
      const frontToastHeight = heights[0];
      toast.setAttribute("data-front", `${index === 0}`);
      toast.setAttribute("data-hidden", `${index > 2}`);
      toast.style.setProperty("--index", `${index}`);
      toast.style.setProperty("--height", `${height}px`);
      toast.style.setProperty("--front-height", `${frontToastHeight}px`);
      const hoverOffsetY = heights
        .slice(0, index)
        .reduce((res, next) => (res += next), 0);
      toast.style.setProperty("--hover-offset-y", `-${hoverOffsetY}px`);
    });
  }, []);

  const handleAddToast = React.useCallback((toast: Toast) => {
    setToasts((currentToasts) => {
      const newMap = new Map(currentToasts);
      newMap.set(String(Date.now()), { ...toast, open: true });

      return newMap;
    });
  }, []);

  const handleRemoveToast = React.useCallback((key: string) => {
    setToasts((currentToasts) => {
      const newMap = new Map(currentToasts);
      newMap.delete(key);

      return newMap;
    });
  }, []);

  const handleDispatchDefault = React.useCallback(
    (payload: AddToastPayload) =>
      handleAddToast({ ...payload, status: "default" }),
    [handleAddToast],
  );

  const handleDispatchSuccess = React.useCallback(
    (payload: AddToastPayload) =>
      handleAddToast({ ...payload, status: "success" }),
    [handleAddToast],
  );

  const handleDispatchError = React.useCallback(
    (payload: AddToastPayload) =>
      // default duration of 10 mins for `status: "error"`.
      handleAddToast({ duration: 60 * 1000 * 10, ...payload, status: "error" }),
    [handleAddToast],
  );

  React.useEffect(() => {
    const viewport = viewportRef.current;

    if (viewport) {
      const handleFocus = () => {
        toastElementsMapRef.current.forEach((toast) => {
          toast.setAttribute("data-hovering", "true");
        });
      };

      // @ts-expect-error TODO: get the correct type
      const handleBlur = (event) => {
        if (!viewport.contains(event.target) || viewport === event.target) {
          toastElementsMapRef.current.forEach((toast) => {
            toast.setAttribute("data-hovering", "false");
          });
        }
      };

      viewport.addEventListener("pointermove", handleFocus);
      viewport.addEventListener("pointerleave", handleBlur);
      viewport.addEventListener("focusin", handleFocus);
      viewport.addEventListener("focusout", handleBlur);

      return () => {
        viewport.removeEventListener("pointermove", handleFocus);
        viewport.removeEventListener("pointerleave", handleBlur);
        viewport.removeEventListener("focusin", handleFocus);
        viewport.removeEventListener("focusout", handleBlur);
      };
    }
  }, []);

  const toastApi = React.useMemo(
    () =>
      Object.assign(handleDispatchDefault, {
        success: handleDispatchSuccess,
        error: handleDispatchError,
      }),
    [handleDispatchDefault, handleDispatchSuccess, handleDispatchError],
  );

  return (
    <ToastContext.Provider value={toastApi}>
      <ToastContextImpl.Provider
        value={React.useMemo(
          () => ({
            toastElementsMapRef,
            sortToasts,
          }),
          [sortToasts],
        )}
      >
        <ToastPrimitives.Provider {...props} swipeDirection="right">
          {children}
          {Array.from(toasts).map(([key, toast]) => (
            <Toast
              key={key}
              id={key}
              toast={toast}
              onOpenChange={(open) => {
                if (!open) {
                  toastElementsMapRef.current.delete(key);
                  sortToasts();

                  if (!open) {
                    setTimeout(() => {
                      handleRemoveToast(key);
                    }, ANIMATION_OUT_DURATION);
                  }
                }
              }}
            />
          ))}
          <ToastPrimitives.Viewport
            ref={viewportRef}
            className={toastViewport}
          />
        </ToastPrimitives.Provider>
      </ToastContextImpl.Provider>
    </ToastContext.Provider>
  );
};

export const ToastCard = ({ toast }: { toast: Toast }) => {
  return (
    <Box
      align="center"
      className={toastCard}
      data-status={toast.status}
      display="flex"
      gap="2"
    >
      <ToastStatusIcon status={toast.status} />

      <Box direction="column" display="flex" style={{ flex: 1 }}>
        {toast.title && (
          <ToastPrimitives.Title asChild>
            <Heading as="h2" styleAs="h6">
              {toast.title}
            </Heading>
          </ToastPrimitives.Title>
        )}
        <ToastPrimitives.Description asChild>
          <Text color="subtle">{toast.description}</Text>
        </ToastPrimitives.Description>
      </Box>

      {toast.action}

      <ToastPrimitives.Close asChild>
        <IconButton aria-label="Close" size="1" variant="ghost">
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            ></path>
          </svg>
        </IconButton>
      </ToastPrimitives.Close>
    </Box>
  );
};

const Toast = ({ ...props }: ToastPrimitives.ToastProps & { toast: Toast }) => {
  const { onOpenChange, toast, id, ...toastProps } = props;
  const ref = React.useRef<HTMLLIElement>(null);
  const context = React.useContext(ToastContextImpl);
  const { sortToasts, toastElementsMapRef } = context;
  const toastElementsMap = toastElementsMapRef.current;

  React.useLayoutEffect(() => {
    if (ref.current) {
      toastElementsMap?.set(id as string, ref.current);
      sortToasts();
    }
  }, [id, sortToasts, toastElementsMap]);

  return (
    <ToastPrimitives.Root
      {...toastProps}
      ref={ref}
      type={toast.type}
      duration={toast.duration}
      className={toastRoot}
      onOpenChange={onOpenChange}
    >
      <ToastCard toast={toast} />
    </ToastPrimitives.Root>
  );
};

const ToastStatusIcon = ({ status }: { status: Toast["status"] }) => {
  return status !== "default" ? (
    <Box>
      {status === "success" && (
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.49991 0.877045C3.84222 0.877045 0.877075 3.84219 0.877075 7.49988C0.877075 11.1575 3.84222 14.1227 7.49991 14.1227C11.1576 14.1227 14.1227 11.1575 14.1227 7.49988C14.1227 3.84219 11.1576 0.877045 7.49991 0.877045ZM1.82708 7.49988C1.82708 4.36686 4.36689 1.82704 7.49991 1.82704C10.6329 1.82704 13.1727 4.36686 13.1727 7.49988C13.1727 10.6329 10.6329 13.1727 7.49991 13.1727C4.36689 13.1727 1.82708 10.6329 1.82708 7.49988ZM10.1589 5.53774C10.3178 5.31191 10.2636 5.00001 10.0378 4.84109C9.81194 4.68217 9.50004 4.73642 9.34112 4.96225L6.51977 8.97154L5.35681 7.78706C5.16334 7.59002 4.84677 7.58711 4.64973 7.78058C4.45268 7.97404 4.44978 8.29061 4.64325 8.48765L6.22658 10.1003C6.33054 10.2062 6.47617 10.2604 6.62407 10.2483C6.77197 10.2363 6.90686 10.1591 6.99226 10.0377L10.1589 5.53774Z"
            fill={theme.color.text.positive.default}
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      )}
      {status === "error" && (
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.877075 7.49988C0.877075 3.84219 3.84222 0.877045 7.49991 0.877045C11.1576 0.877045 14.1227 3.84219 14.1227 7.49988C14.1227 11.1575 11.1576 14.1227 7.49991 14.1227C3.84222 14.1227 0.877075 11.1575 0.877075 7.49988ZM7.49991 1.82704C4.36689 1.82704 1.82708 4.36686 1.82708 7.49988C1.82708 10.6329 4.36689 13.1727 7.49991 13.1727C10.6329 13.1727 13.1727 10.6329 13.1727 7.49988C13.1727 4.36686 10.6329 1.82704 7.49991 1.82704ZM9.85358 5.14644C10.0488 5.3417 10.0488 5.65829 9.85358 5.85355L8.20713 7.49999L9.85358 9.14644C10.0488 9.3417 10.0488 9.65829 9.85358 9.85355C9.65832 10.0488 9.34173 10.0488 9.14647 9.85355L7.50002 8.2071L5.85358 9.85355C5.65832 10.0488 5.34173 10.0488 5.14647 9.85355C4.95121 9.65829 4.95121 9.3417 5.14647 9.14644L6.79292 7.49999L5.14647 5.85355C4.95121 5.65829 4.95121 5.3417 5.14647 5.14644C5.34173 4.95118 5.65832 4.95118 5.85358 5.14644L7.50002 6.79289L9.14647 5.14644C9.34173 4.95118 9.65832 4.95118 9.85358 5.14644Z"
            fill={theme.color.text.negative.default}
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      )}
    </Box>
  ) : null;
};

export const ToastAction = (props: ToastPrimitives.ToastActionProps) => {
  return <ToastPrimitives.Action {...props} />;
};

export const ToastClose = ToastPrimitives.Close;
