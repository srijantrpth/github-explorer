import { useState } from 'react'
import { Provider } from "@/components/ui/provider"


export type Repository = {
id: number;
name: string;
full_name: string;
html_url: string;
description: string;
stargazers_count: number;
owner:{
avatar_url: string;
};
};
function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider>
      
    </Provider>
  )
}

export default App
