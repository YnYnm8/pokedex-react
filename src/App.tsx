
import { useState } from 'react';
import List from './composant/List';
import Search from './composant/Search';
import './style.css';



export default function App() {

 const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <div className='page'>
      <div className='container-list'>
     <List onSelectPokemon={setSelectedId} />
      </div>

      <div className='right-container'>
      <Search selectedId={selectedId} />
      </div>
    </div>
  )
}



