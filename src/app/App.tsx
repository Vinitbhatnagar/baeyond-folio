import './App.css'
import Scene from '../three/scene/Scene'
import DesignPreview from './DesignPreview'
import Hero from '../sections/Hero'
import Preloader from '../components/preloader/Preloader'
import { LoadingProvider } from '../context/LoadingContext'

// Set to true to skip the preloader during development.
const PRELOADER_DISABLED = false;

export default function App() {
  return (
    <LoadingProvider>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Scene />
      </div>
      <DesignPreview />
      <Hero />
      <Preloader disabled={PRELOADER_DISABLED} />
    </LoadingProvider>
  )
}
