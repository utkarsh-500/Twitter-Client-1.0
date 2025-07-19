import "@/styles/globals.css";
import type { AppProps } from "next/app";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools"
import { GoogleOAuthProvider } from "@react-oauth/google";
import {QueryClientProvider,QueryClient} from "@tanstack/react-query"
import { Toaster } from "react-hot-toast";
const queryclient=new QueryClient();
export default function App({ Component, pageProps }: AppProps) {
  return(
    <div>
      <QueryClientProvider client={queryclient}>
      <GoogleOAuthProvider clientId="372280056514-q7fjbjr9hdjvl6n9bbigdjkcgngfghgd.apps.googleusercontent.com">
    <Component {...pageProps} />;
    <Toaster/>
    <ReactQueryDevtools/>
    </GoogleOAuthProvider>
    </QueryClientProvider>
    </div>
  )
   
}
