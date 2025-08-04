import "./felsanimain.css"

function Movie({ title, year, duration, image, quality }) {
  return (
    <div className="card">
      <div className="slika_filma">
        <img src={image} alt={title} />
      </div>
      <div className="opis_filma">
        <div className="naziv_filma">{title}</div>
        <div className="godine_minute">{year} • {duration} min • {quality}</div>
      </div>
    </div>
  )
}

export default Movie