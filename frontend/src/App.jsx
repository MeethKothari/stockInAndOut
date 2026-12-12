import './App.css'
import { SnackbarProvider } from 'notistack';
import Form from './Components/Form'
import StockTable from './Components/StockTable'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <SnackbarProvider
      maxSnack={3}
      autoHideDuration={5000}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/form" element={<Form />} />
          <Route path="/" element={<StockTable />} />
        </Routes>
      </BrowserRouter>
    </SnackbarProvider>
  )
}

export default App