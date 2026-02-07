type MovieProps = {
  title?: string;
  director?: string;
  year?: number;
  studio?: string;
  poster?: string;
};

export default function Movie({
    title = 'Title',
    director = 'Director',
    year = 1925,
    studio = 'Studio',
    poster = 'placeholder.com'
}: MovieProps) {
  return (
    <div>
      <h1>{title}</h1>
      <img src={poster} alt={`${title}`} />
      <div className="movie-details">
            <p>Directed by {director}</p>
            <p>Released in {year}</p>
            <p>Produced by {studio}</p>
      </div>
    </div>
  );
}