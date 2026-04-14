function GameCard({ title, description, image, link, label }) {
  return (
    <article className="game-card">
      <img src={image} alt={title} />
      <div className="game-card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={link} target="_blank" rel="noreferrer">
          {label}
        </a>
      </div>
    </article>
  )
}

export default GameCard
