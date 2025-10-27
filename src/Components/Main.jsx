import { Link } from "react-router"

function Main(){
    return(
    <main className="w-full max-w-[1440px] flex-1">
        <section className="relative bg-white rounded-2xl overflow-hidden shadow-lg p-8 my-6">
          {/* Decorative circle */}
          <div className="absolute -top-8 -left-8 w-40 h-40 rounded-full opacity-30 bg-gradient-to-br from-indigo-300 to-indigo-500" aria-hidden />
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">Ship less friction. Track more tickets.</h1>
              <p className="mt-4 text-gray-600 max-w-xl">A simple ticket management system demo across React, Vue, and Twig — built for learning and consistent UX.</p>
              <div className="mt-6 flex gap-3">
                <Link to="/auth/signup" className="px-4 py-2 rounded-md bg-indigo-600 text-white">Get Started</Link>
                <Link to="/auth/login" className="px-4 py-2 rounded-md border">Login</Link>
              </div>
            </div>
            <div className="w-full md:w-1/3">
              {/* hero illustration / placeholder */}
              <div className="bg-gradient-to-tr from-white to-indigo-50 rounded-xl p-6 shadow-inner">
                <p className="text-sm text-gray-500">Track, assign and resolve tickets quickly.</p>
              </div>
            </div>
          </div>

          {/* wave svg at bottom */}
          <div className="mt-8" aria-hidden>
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#000b76" fill-opacity="1" d="M0,288L48,272C96,256,192,224,288,186.7C384,149,480,107,576,112C672,117,768,171,864,160C960,149,1056,75,1152,80C1248,85,1344,171,1392,213.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>
          </div>
        </section>

        {/* Features cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 rounded-xl shadow bg-white"> <h3 className="font-semibold">Create Tickets</h3><p className="text-sm text-gray-600">Create tickets and track their lifecycle.</p></div>
          <div className="p-6 rounded-xl shadow bg-white"> <h3 className="font-semibold">Manage Status</h3><p className="text-sm text-gray-600">Open, in_progress, closed — color coded.</p></div>
          <div className="p-6 rounded-xl shadow bg-white"> <h3 className="font-semibold">Authentication</h3><p className="text-sm text-gray-600">Simple simulated auth with session token.</p></div>
        </section>
      </main>
    )
}

export default Main