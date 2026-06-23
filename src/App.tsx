import { useEffect, useState } from "react";
import { Provider } from "./components/ui/provider";
import { RepoList } from "./components/RepoList";
import { SearchBar } from "./components/SearchBar";

export type Repository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  owner: {
    avatar_url: string;
  };
};

function App() {
  const [query, setQuery] = useState<string>("react");
  const changeQuery = (newQuery: string) => {
    setQuery(() => newQuery);
  };

  const [repositories, setRepositories] = useState<Repository[]>([]);
  useEffect(() => {
    if (!query.trim()) return;
    const controller = new AbortController();
    const { signal } = controller;
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_ENDPOINT}?q=${query}&sort=stars&order=desc`,
          { signal },
        );
        const data = await response.json();
        setRepositories(() => data.items);
      } catch (error) {
        console.log(`An Error Occured during API Call: ${error}`);
      }
    };
    const timerId = setTimeout(() => {
      fetchData();
    }, 500);

    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [query]);
  return (
    <Provider>
      <SearchBar query={query} queryChange={changeQuery} />

      <RepoList repos={repositories} />
    </Provider>
  );
}

export default App;
