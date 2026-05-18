import AppRoutes from "@/app/routes";
import { AppProviders } from "@/app/providers/AppProviders";

function App() {
  return (
    <div className="min-h-screen text-white bg-black">
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </div>
  )
}

export default App
