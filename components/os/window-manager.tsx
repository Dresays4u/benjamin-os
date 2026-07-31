"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

export type AppId =
  | "home"
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "contact"
  | "blog"
  | "resume"
  | "case-study";

export type OSWindow = {
  key: string; // unique instance key, e.g. "projects" or "case-study:sec-data-insights"
  appId: AppId;
  title: string;
  payload?: string; // e.g. project slug
  z: number;
  minimized: boolean;
  maximized: boolean;
  pos: { x: number; y: number };
};

type OSState = {
  windows: OSWindow[];
  zCounter: number;
  startOpen: boolean;
  notificationsOpen: boolean;
  pinned: string[]; // pinned project slugs (session only)
  sound: boolean;
  booted: boolean;
};

type Action =
  | { type: "OPEN"; appId: AppId; title: string; payload?: string }
  | { type: "CLOSE"; key: string }
  | { type: "FOCUS"; key: string }
  | { type: "MINIMIZE"; key: string }
  | { type: "TOGGLE_MAXIMIZE"; key: string }
  | { type: "SET_START"; open: boolean }
  | { type: "SET_NOTIFICATIONS"; open: boolean }
  | { type: "TOGGLE_PIN"; slug: string }
  | { type: "SET_SOUND"; on: boolean }
  | { type: "BOOTED" };

const CASCADE = 32;

function reducer(state: OSState, action: Action): OSState {
  switch (action.type) {
    case "OPEN": {
      const key = action.payload ? `${action.appId}:${action.payload}` : action.appId;
      const existing = state.windows.find((w) => w.key === key);
      const z = state.zCounter + 1;
      if (existing) {
        return {
          ...state,
          zCounter: z,
          startOpen: false,
          windows: state.windows.map((w) =>
            w.key === key ? { ...w, minimized: false, z } : w
          ),
        };
      }
      const n = state.windows.length;
      const win: OSWindow = {
        key,
        appId: action.appId,
        title: action.title,
        payload: action.payload,
        z,
        minimized: false,
        maximized: false,
        pos: { x: 60 + (n % 6) * CASCADE, y: 48 + (n % 6) * CASCADE },
      };
      return { ...state, zCounter: z, startOpen: false, windows: [...state.windows, win] };
    }
    case "CLOSE":
      return { ...state, windows: state.windows.filter((w) => w.key !== action.key) };
    case "FOCUS": {
      const z = state.zCounter + 1;
      return {
        ...state,
        zCounter: z,
        windows: state.windows.map((w) =>
          w.key === action.key ? { ...w, z, minimized: false } : w
        ),
      };
    }
    case "MINIMIZE":
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.key === action.key ? { ...w, minimized: true } : w
        ),
      };
    case "TOGGLE_MAXIMIZE": {
      const z = state.zCounter + 1;
      return {
        ...state,
        zCounter: z,
        windows: state.windows.map((w) =>
          w.key === action.key ? { ...w, maximized: !w.maximized, z } : w
        ),
      };
    }
    case "SET_START":
      return { ...state, startOpen: action.open, notificationsOpen: false };
    case "SET_NOTIFICATIONS":
      return { ...state, notificationsOpen: action.open, startOpen: false };
    case "TOGGLE_PIN":
      return {
        ...state,
        pinned: state.pinned.includes(action.slug)
          ? state.pinned.filter((s) => s !== action.slug)
          : [...state.pinned, action.slug],
      };
    case "SET_SOUND":
      return { ...state, sound: action.on };
    case "BOOTED":
      return { ...state, booted: true };
    default:
      return state;
  }
}

const initial: OSState = {
  windows: [],
  zCounter: 10,
  startOpen: false,
  notificationsOpen: false,
  pinned: [],
  sound: false,
  booted: false,
};

type OSContextValue = {
  state: OSState;
  open: (appId: AppId, title: string, payload?: string) => void;
  close: (key: string) => void;
  focus: (key: string) => void;
  minimize: (key: string) => void;
  toggleMaximize: (key: string) => void;
  setStart: (open: boolean) => void;
  setNotifications: (open: boolean) => void;
  togglePin: (slug: string) => void;
  setSound: (on: boolean) => void;
  booted: () => void;
};

const OSContext = createContext<OSContextValue | null>(null);

export function OSProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  const open = useCallback(
    (appId: AppId, title: string, payload?: string) =>
      dispatch({ type: "OPEN", appId, title, payload }),
    []
  );
  const close = useCallback((key: string) => dispatch({ type: "CLOSE", key }), []);
  const focus = useCallback((key: string) => dispatch({ type: "FOCUS", key }), []);
  const minimize = useCallback((key: string) => dispatch({ type: "MINIMIZE", key }), []);
  const toggleMaximize = useCallback(
    (key: string) => dispatch({ type: "TOGGLE_MAXIMIZE", key }),
    []
  );
  const setStart = useCallback((o: boolean) => dispatch({ type: "SET_START", open: o }), []);
  const setNotifications = useCallback(
    (o: boolean) => dispatch({ type: "SET_NOTIFICATIONS", open: o }),
    []
  );
  const togglePin = useCallback((slug: string) => dispatch({ type: "TOGGLE_PIN", slug }), []);
  const setSound = useCallback((on: boolean) => dispatch({ type: "SET_SOUND", on }), []);
  const booted = useCallback(() => dispatch({ type: "BOOTED" }), []);

  const value = useMemo(
    () => ({
      state,
      open,
      close,
      focus,
      minimize,
      toggleMaximize,
      setStart,
      setNotifications,
      togglePin,
      setSound,
      booted,
    }),
    [state, open, close, focus, minimize, toggleMaximize, setStart, setNotifications, togglePin, setSound, booted]
  );

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error("useOS must be used inside OSProvider");
  return ctx;
}
