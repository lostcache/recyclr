import { useState } from 'react'
import CenterMap from './components/CenterMap'

interface Classification {
  label: string;
  confidence: number;
  category: string;
}

interface Center {
  id: number;
  name: string;
  lat: number;
  lon: number;
  address: string;
  distance: number;
}

function App() {
  const [classification, setClassification] = useState<Classification | null>(null)
  const [centers, setCenters] = useState<Center[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      // 1. Upload and classify
      const uploadRes = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData
      })
      if (!uploadRes.ok) throw new Error('Failed to upload image')
      const uploadData = await uploadRes.json()
      setClassification(uploadData.classification)

      // 2. Get user location (hardcoded for MVP demo if browser denied)
      const userLoc: [number, number] = [37.7749, -122.4194] // Default SF
      
      // 3. Get centers
      const centersRes = await fetch(`http://localhost:8000/centers?lat=${userLoc[0]}&lon=${userLoc[1]}&item_type=${uploadData.classification.label}`)
      if (!centersRes.ok) throw new Error('Failed to fetch recycling centers')
      const centersData = await centersRes.json()
      setCenters(centersData)

    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <header className="py-6 px-4 bg-green-600 text-white shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Recyclr</h1>
          <nav className="text-sm font-medium">E-Waste Focus</nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-4">
        {!classification ? (
          <section className="text-center space-y-8">
            <h2 className="text-5xl font-extrabold text-gray-800 dark:text-white">
              Recycling <span className="text-green-600">Electronics</span> Made Simple.
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Snap a photo of your old gadgets and we'll show you exactly where to responsibly recycle them.
            </p>
            
            <div className="flex flex-col items-center justify-center p-12 border-4 border-dashed border-gray-300 dark:border-gray-700 rounded-3xl hover:border-green-500 transition-colors cursor-pointer bg-gray-50 dark:bg-gray-800 relative">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={loading}
              />
              <div className="space-y-4">
                <div className="text-6xl text-green-600">📷</div>
                <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                  {loading ? 'Processing...' : 'Upload or Take Photo'}
                </div>
                <p className="text-sm text-gray-500">Supports JPG, PNG up to 10MB</p>
              </div>
            </div>
            {error && <p className="text-red-500 font-medium">{error}</p>}
          </section>
        ) : (
          <section className="space-y-12 animate-in fade-in duration-700">
            <div className="bg-green-50 dark:bg-green-900/20 p-8 rounded-3xl border border-green-200 dark:border-green-800 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 space-y-2 text-center md:text-left">
                <h3 className="text-sm font-bold uppercase tracking-wider text-green-700 dark:text-green-400">Identified Item</h3>
                <p className="text-4xl font-black capitalize">{classification.label}</p>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <span className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-xs font-bold border border-gray-200 dark:border-gray-700">
                    {classification.category}
                  </span>
                  <span className="text-xs italic">Confidence: {(classification.confidence * 100).toFixed(0)}%</span>
                </div>
              </div>
              <button 
                onClick={() => setClassification(null)}
                className="text-sm font-semibold text-green-700 dark:text-green-400 hover:underline"
              >
                Scan Another Item
              </button>
            </div>

            <div className="space-y-6">
              <h4 className="text-2xl font-bold">Nearby Recycling Centers</h4>
              <CenterMap centers={centers} userLocation={[37.7749, -122.4194]} />
              
              <div className="grid md:grid-cols-2 gap-4">
                {centers.map(center => (
                  <div key={center.id} className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                    <h5 className="font-bold text-lg mb-1">{center.name}</h5>
                    <p className="text-sm text-gray-500 mb-4">{center.address}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-green-600">{center.distance} km away</span>
                      <a 
                        href={`https://maps.google.com/?q=${center.lat},${center.lon}`} 
                        target="_blank" 
                        className="text-xs font-bold bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-lg hover:bg-green-600 hover:text-white transition-colors"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
