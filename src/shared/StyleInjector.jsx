import { useEffect } from "react";
import GLOBAL_CSS from "./globalStyles";

export default function StyleInjector() {
  useEffect(() => {
    if (!document.getElementById("sc-global-styles")) {
      const style = document.createElement("style");
      style.id = "sc-global-styles";
      style.textContent = GLOBAL_CSS;
      document.head.appendChild(style);
    }
  }, []);
  return null;
}
