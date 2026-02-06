import { useState } from "react";
import styled from "styled-components";
import MovieCard from "../assets/components/MovieCard";

const HomeContainer = styled.div`
  padding: 2rem 0;
  width: 100%;
  box-sizing: border-box;
`;

const SearchForm = styled.form`
  max-width: 600px;
  margin: 0 auto 2rem;
  display: flex;
  gap: 1rem;
  padding: 0 1rem;

  @media (max-width: 639px) {
    margin-bottom: 1rem;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 4px;
  background-color: #333;
  color: white;
  font-size: 1rem;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #666;
  }
`;

const SearchButton = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: #e50914;
  color: white;
  border-radius: 4px;
  font-weight: 500;
  transition: background-color 0.2s;
  white-space: nowrap;

  &:hover {
    background-color: #f40612;
  }
`;

const MoviesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  padding: 1rem;
  width: 100%;
  box-sizing: border-box;
`;

function Home() {
  const [SearchQuery, setSearchQuery] = useState("");
  const movies = [
    { id: 1, title: "Inception", dateRelease: "2010-07-16" },
    { id: 2, title: "Interstellar", dateRelease: "2014-11-07" },
    { id: 3, title: "The Dark Knight", dateRelease: "2008-07-18" },
    { id: 4, title: "Tenet", dateRelease: "2020-08-26" },
  ];

  const SearchHandle = (e) => {
    e.preventDefault();
    setSearchQuery("");
  };

  return (
    <HomeContainer>
      <SearchForm onSubmit={SearchHandle}>
        <SearchInput
          type="text"
          placeholder="Search for movie.."
          value={SearchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <SearchButton type="submit">Search</SearchButton>
      </SearchForm>

      <MoviesGrid>
        {movies
          .filter((movie) =>
            movie.title.toLowerCase().startsWith(SearchQuery.toLowerCase())
          )
          .map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
      </MoviesGrid>
    </HomeContainer>
  );
}

export default Home;
