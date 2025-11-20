import './App.css'
import Header from './components/Header';
import Content from './components/Content';

function App() {

  return (
    <div className="notificationsFrame">
        <div className="panel">
          <Header />
          <Content />
        </div>
    </div>
  )
}

export default App
