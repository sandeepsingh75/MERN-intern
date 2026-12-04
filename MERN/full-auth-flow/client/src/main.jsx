import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactDOM from 'react-dom/client'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import { Auth0Provider } from "@auth0/auth0-react";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <Auth0Provider
      domain="dev-o3e3dm84kl6fnyvy.us.auth0.com"
      clientId="bCrgvWeukmspLNRrMBg2efTWGfFaMBc4"
      authorizationParams={{ redirect_uri: window.location.origin }}
    >
    <App />
    </Auth0Provider>
  </QueryClientProvider>,
)
