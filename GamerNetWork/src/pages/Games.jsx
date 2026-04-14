import GameCard from '../components/GameCard'

function Games() {
  const games = [
    {
      title: 'Cyberpunk 2077',
      description: 'Uma aventura em um mundo aberto cyberpunk com muita ação e narrativa imersiva.',
      image: 'https://www.cyberpunk.net/build/images/pre-order/buy-b/keyart-ue-pt-br@2x-cd66fd0d.jpg',
      link: 'https://www.cyberpunk.net/',
      label: 'Veja mais'
    },
    {
      title: 'Zenless Zone Zero',
      description: 'é um RPG de ação urbano futurista onde você explora dimensões caóticas e luta com uma equipe estilosa para proteger a última cidade da humanidade.',
      image: 'https://fastcdn.hoyoverse.com/content-v2/plat/124392/3ba9a74bbed3272ff0a14e861e1e8418_8953409163702722405.png',
      link: 'https://zenless.hoyoverse.com/en-us/',
      label: 'Veja mais'
    }
  ]

  return (
    <section className="page games-page">
      <h2>Conteúdo de Jogos</h2>
      <p>Seja bem-vindo ao nosso fandom de jogos!</p>
      <div className="game-grid">
        {games.map((game) => (
          <GameCard key={game.title} {...game} />
        ))}
      </div>
    </section>
  )
}

export default Games
