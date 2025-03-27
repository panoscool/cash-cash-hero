export const isBrowser = typeof window !== "undefined";

export const isSessionStorageSupported = () => {
  if (!isBrowser) {
    return false;
  }

  try {
    sessionStorage.setItem("test", "test");
    sessionStorage.removeItem("test");

    return true;
  } catch (e) {
    console.error("isSessionStorageSupported", e);
    return false;
  }
};

export const isLocalStorageSupported = () => {
  if (!isBrowser) {
    return false;
  }

  try {
    localStorage.setItem("test", "test");
    localStorage.removeItem("test");

    return true;
  } catch (e) {
    console.error("isLocalStorageSupported", e);
    return false;
  }
};
