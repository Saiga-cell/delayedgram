import "../globals.css";
import NavBar from "../ui/Navbar";

export default async function MainLayout({ children }) {
  return (
    <div className="flex h-dvh flex-row">
      <NavBar />
      <div className="h-full w-full">{children}</div>
    </div>
  );
}
