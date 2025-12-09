import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { HomeScreen } from './screens/Home';
import { Editor } from './screens/Editor'; 
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Wrapper for editor
const EditorRouteWrapper = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();   
  const noteId = id; 

  return (
    <Editor 
      noteId={noteId} 
      onGoBack={() => navigate('/')} 
    />
  );
};

// Wrapper for Home
const HomeRouteWrapper = () => {
  const navigate = useNavigate();
  
  const handleNavigateToEditor = (noteId?: string) => {
    if (noteId) {
      navigate(`/note/${noteId}`);
    } else {
      navigate('/new');
    }
  };

  return <HomeScreen onNavigateToEditor={handleNavigateToEditor} />;
};

function App() {
  return (
    <BrowserRouter>
      <div className="App" style={{ width: "100vw", minHeight: '100vh', backgroundColor: 'white' }}>
        <ToastContainer 
          position="bottom-center"
          autoClose={3000}
          hideProgressBar={true}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        <Routes>
          <Route path="/" element={<HomeRouteWrapper />} />
          <Route path="/new" element={<EditorRouteWrapper />} />
          <Route path="/note/:id" element={<EditorRouteWrapper />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;