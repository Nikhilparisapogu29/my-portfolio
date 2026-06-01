function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navbar */}
      <nav className="p-6 bg-slate-800 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">MyPortfolio</h1>
          <div className="space-x-6 hidden md:flex">
            <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="container mx-auto px-6 py-32 text-center">
        <h2 className="text-6xl font-bold mb-6">
          Hi, I'm <span className="text-cyan-400">Parisapogu.Nikhil Shyam</span>
        </h2>
        <p className="text-2xl text-slate-300 mb-8">
          Frontend Developer | React Enthusiast | Problem Solver
        </p>
        <a href="#projects" className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg transition inline-block">
          View My Work
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="bg-slate-800 py-20">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-12 text-cyan-400">About Me</h3>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto text-center leading-relaxed">
            I'm a B.Tech student passionate about building web apps..., TypeScript, and Tailwind CSS. I love creating beautiful and functional user interfaces that solve real-world problems.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
  <div className="container mx-auto px-6">
    <h3 className="text-4xl font-bold text-center mb-12 text-cyan-400">My Projects</h3>
    <div className="grid md:grid-cols-3 gap-8">
      
      {/* Project 1 */}
      <div className="bg-slate-800 p-6 rounded-lg hover:scale-105 transition duration-300 border border-slate-700">
        <div className="text-4xl mb-4">🛒</div>
        <h4 className="text-2xl font-bold mb-3 text-cyan-400">E-Commerce UI</h4>
        <p className="text-slate-300 mb-4">
          Modern shopping website UI built with React & Tailwind CSS. Features product cards, cart functionality, and responsive design.
        </p>
        <div className="flex gap-2 mb-4">
          <span className="bg-slate-700 px-2 py-1 rounded text-xs">React</span>
          <span className="bg-slate-700 px-2 py-1 rounded text-xs">Tailwind</span>
        </div>
        <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded transition w-full">
          View Demo
        </button>
      </div>

      {/* Project 2 */}
      <div className="bg-slate-800 p-6 rounded-lg hover:scale-105 transition duration-300 border border-slate-700">
        <div className="text-4xl mb-4">📝</div>
        <h4 className="text-2xl font-bold mb-3 text-cyan-400">Task Manager App</h4>
        <p className="text-slate-300 mb-4">
          A productivity app to manage daily tasks. Add, delete, and mark tasks as complete. Built with React hooks for state management.
        </p>
        <div className="flex gap-2 mb-4">
          <span className="bg-slate-700 px-2 py-1 rounded text-xs">React</span>
          <span className="bg-slate-700 px-2 py-1 rounded text-xs">JavaScript</span>
        </div>
        <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded transition w-full">
          View Demo
        </button>
      </div>

      {/* Project 3 */}
      <div className="bg-slate-800 p-6 rounded-lg hover:scale-105 transition duration-300 border border-slate-700">
        <div className="text-4xl mb-4">🌤️</div>
        <h4 className="text-2xl font-bold mb-3 text-cyan-400">Weather Dashboard</h4>
        <p className="text-slate-300 mb-4">
          Real-time weather app showing temperature, humidity, and forecasts. Integrated with OpenWeather API for live data.
        </p>
        <div className="flex gap-2 mb-4">
          <span className="bg-slate-700 px-2 py-1 rounded text-xs">React</span>
          <span className="bg-slate-700 px-2 py-1 rounded text-xs">API</span>
        </div>
        <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded transition w-full">
          View Demo
        </button>
      </div>

    </div>
  </div>
</section>

      {/* Contact Footer */}
      <footer id="contact" className="bg-slate-800 py-12 text-center border-t border-slate-700">
        <h3 className="text-3xl font-bold mb-4 text-cyan-400">Get In Touch</h3>
        <p className="text-slate-300 mb-6">nikhilparisapogu@gmail.com</p>
        <p className="text-slate-500">© 2026 Parisapogu.Nikhil Shyam. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App