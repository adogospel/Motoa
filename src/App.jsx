import AppRouter from "@/router/AppRouter";

import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

const App = () => {
  return (
    <SmoothScrollProvider>
      <AppRouter />
    </SmoothScrollProvider>
  );
};

export default App;