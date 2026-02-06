import styled from "@emotion/styled";
import { useState } from "react";

function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [userRating, setUserRating] = useState(null);

  const onFavoriteClick = () => setIsFavorite(!isFavorite);
  const onRatingChange = (e) => setUserRating(e.target.value);

  return (
    <Card>
      <Poster>
        <img src={movie.url} alt={movie.title} />
        <Overlay className="overlay">
          <FavoriteBtn active={isFavorite} onClick={onFavoriteClick}>
            ❤️
          </FavoriteBtn>
          
        </Overlay>
      </Poster>

      <MovieInfo>
        <h3>{movie.title}</h3>
        <p>{movie.releas_date}</p>
        {userRating && <UserRating>{`★ ${userRating}`}</UserRating>}
      </MovieInfo>
    </Card>
  );
}

// 🎨 Styled Components

const Card = styled.div`
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  background-color: #dfd5d5ff;
  transition: transform 0.2s;
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
  }

  &:hover > div.overlay {
    opacity: 1;
  }

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const Poster = styled.div`
  position: relative;
  aspect-ratio: 2/3;
  width: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(124, 120, 120, 0.1),
    rgba(0, 0, 0, 0.8)
  );
  opacity: 0;
  transition: opacity 0.2s;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1rem;
`;

const FavoriteBtn = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  color: ${(props) => (props.active ? "#ff4757" : "white")};
  font-size: 1.5rem;
  padding: 0.5rem;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: cent;
  `;
 const MovieInfo = styled.div`
  padding: 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  /* إضافة لون الخلفية */
  background-color: rgba(0, 0, 0, 0.6); /* يمكنك تغييره حسب رغبتك */

  h3 {
    font-size: 1rem;
    margin: 0;
    color: white; /* لتكون النصوص ظاهرة على الخلفية الداكنة */
  }

  p {
    color: #dddddd; /* يمكنك تغييره حسب الخلفية */
    font-size: 0.9rem;
    margin: 0;
  }

  @media (max-width: 768px) {
    padding: 0.75rem;
  }
`;

  export default MovieCard;
