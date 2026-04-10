'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircle, RefreshCcw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col items-center justify-center p-8 space-y-6 animate-in zoom-in duration-300">
      <div className="h-24 w-24 rounded-[2.5rem] bg-red-50 flex items-center justify-center text-red-600 shadow-xl shadow-red-100/50">
        <AlertCircle className="h-12 w-12" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black uppercase tracking-tighter text-zinc-900">
          Operational <span className="text-red-600">Interruption</span>
        </h2>
        <p className="text-sm font-medium text-zinc-500 max-w-[400px]">
          The system encountered a logic anomaly. Our telemetry has been updated and engineers are investigating.
        </p>
      </div>
      <Button 
        onClick={() => reset()}
        className="h-12 px-10 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:scale-105 transition-all"
      >
        <RefreshCcw className="h-4 w-4 mr-2" /> Reboot Session
      </Button>
    </div>
  )
}
