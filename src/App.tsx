import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<div>Home Page</div>} />
				<Route path='/about' element={<div>About Page</div>} />
				<Route path='/contact' element={<div>Contact Page</div>} />
				<Route path='*' element={<div>404 Not Found</div>} />
			</Routes>
			<Footer />
		</BrowserRouter>
	)
}

export default App
