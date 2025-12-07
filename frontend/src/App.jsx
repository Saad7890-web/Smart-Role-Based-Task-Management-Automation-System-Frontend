import "./index.css";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">DaisyUI Test</h1>

      <button className="btn btn-primary mb-6">Primary Button</button>

      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Card Title</h2>
          <p>This is a test card to check DaisyUI styling.</p>
          <div className="card-actions justify-end">
            <button className="btn btn-secondary">Click Me</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
