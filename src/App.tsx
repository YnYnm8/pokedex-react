
import List from './composant/List';
import Search from './composant/Search';


import './style.css';



function App() {


  return (
    <div className='page'>
      <div className='container-list'>
      <List />
      </div>

      <div className='right-container'>
      <Search />
      </div>
    </div>
  )
}

export default App
