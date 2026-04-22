import Navbar from "./Navbar";

function Layout({ children }) {

  return (
    <div className="min-h-screen text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="pt-24 px-4 flex justify-center">

        <div className="w-full max-w-6xl">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Layout;