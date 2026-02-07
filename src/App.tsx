import './App.css'
import Movie from './components/Movie'

function App() {

  return (
    <>
      <Movie
        title="The Martian"
        director="Ridley Scott"
        year={2015}
        studio="20th Century Fox"
        poster=".\public\martian.png"
      />
    </>
  )
}

export default App