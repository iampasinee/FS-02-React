import Contact from './assets/Contact'
import Counter from './assets/Counter';
import Hello from './assets/Hello'

function App() {
  const helloData = [
    {name: 'Pasinee', message: 'Hi there!'},
    {name: 'Tom', message: 'Hello....'},
  ];
  return (
      <div className='App'>
        <Counter />
        {helloData.map((data, index) => (
          <Hello key={index} name={data.name} message={data.message} />
        ))}
        
        <Contact email="Pasinee@gmail.com" phone="123-456-7890" />
      </div>
  );
}

export default App
