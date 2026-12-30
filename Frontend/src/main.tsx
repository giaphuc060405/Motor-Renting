import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css'
import Login from "./pages/login"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {path: '/', element: <Login />}
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
)

