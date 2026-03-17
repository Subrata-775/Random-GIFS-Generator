import logo from './logo.svg';
import './App.css';
import Random from './_Components/Random';
import Tag from './_Components/Tag';


function App() {
  return (
    <div className=" App w-full h-screen  flex flex-col items-center background 
    relative overflow-x-hidden">
      <h1 className='absolute text-center bg-white rounded-lg w-11/12 mt-[40px]
      text-3xl font-bold  px-10 py-2'>RANDOM GIFS</h1>
      <div className='flex flex-col w-full items-center gap-y-10 mt-[120px]'>
        <Random />
        <Tag />
      </div>
    </div>
  );
}

export default App;
