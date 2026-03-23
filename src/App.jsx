import { useState } from "react";
import StyleInjector  from "./shared/StyleInjector";
import { TopBar }     from "./shared/TopBar";
import AdminPortal    from "./admin/AdminPortal";
import DeptPortal     from "./dept/DeptPortal";
import CitizenPortal  from "./citizen/CitizenPortal";
import GeneralPortal  from "./general/GeneralPortal";

export default function App() {
  const [zone, setZone] = useState("general");

  return (
    <>
      <StyleInjector />
      <TopBar active={zone} onNavigate={setZone} />
      <div style={{ marginTop: 40 }}>
        {zone === "admin"   && <AdminPortal   onNavigate={setZone} />}
        {zone === "dept"    && <DeptPortal    onNavigate={setZone} />}
        {zone === "citizen" && <CitizenPortal onNavigate={setZone} />}
        {zone === "general" && <GeneralPortal onNavigate={setZone} />}
      </div>
    </>
  );
}
