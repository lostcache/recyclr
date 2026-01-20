function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-green-600">Recyclr</h1>
      </header>
      <main className="text-center">
        <p className="text-xl mb-4">Identify recyclables instantly.</p>
        <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
          Get Started
        </button>
      </main>
    </div>
  )
}

export default App