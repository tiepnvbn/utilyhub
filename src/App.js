import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* <img src={logo} className="App-logo" alt="logo" /> */}
      <h3 style={{textAlign: 'left'}}>UtilyHub</h3>
      </header>
      <body>
        <p style={{ width: "50%", textAlign: 'center', margin: 'auto' }}>
          Welcome to UtilyHub! We are a website providing useful applications and tools to help you enhance productivity and efficiency in your daily work. Here, you can find a variety of applications, from task management to note-taking and time management. Explore and experience today for more detailed information!
        </p>
        <a
          className="App-link"
          href="https://quillbot.com/grammar-check"
          target="_blank"
          rel="noopener noreferrer"
        >
          Grammer check
        </a>
      </body>
    </div>
  );
}

export default App;
