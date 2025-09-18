import './App.css'
import { EventsSection } from './components/EventsSection'
import { Footer } from './components/Footer'
import { FormEvent } from './components/FormEvento'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'

function App() {


  return (
    <div>
      <Navbar />
      <Hero 
        titolo='Benvenuto nel portale del Comune di Cantù!'
        sottotitolo='Oltre a poter esplorare gli eventi in programma, avrai la possibilità di proporre eventi da svolgere nel nostro comune!'
        button='Proponi un evento'/>
      <EventsSection />
      <FormEvent />
      <Footer />
    </div>
  )
}

export default App

