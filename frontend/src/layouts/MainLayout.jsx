import Navbar from "../components/layout/Navbar";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />

      <main className="container py-4">
        {children}
      </main>
    </>
  );
}

export default MainLayout;
