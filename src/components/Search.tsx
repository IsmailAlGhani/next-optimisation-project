import { ChangeEvent, FormEvent, useState } from "react";

interface SearchProps {
  onSearch: (query: string) => void;
  initialQuery?: string;
}

export function Search({ onSearch, initialQuery = "" }: SearchProps) {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg">
      <div className="join w-full">
        <input
          type="text"
          placeholder="Search products..."
          className="input input-bordered w-full join-item"
          value={query}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary join-item">
          Search
        </button>
      </div>
    </form>
  );
}
