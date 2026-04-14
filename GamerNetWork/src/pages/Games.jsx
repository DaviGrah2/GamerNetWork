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
    },
    {
      title: 'Sword Art Online: Last Recollection',
      description: 'Consistindo no clímax da série de jogos SWORD ART ONLINE, Last Recollection traz o maior número de personagens jogáveis e cenários secundários de SAO! .',
      image: 'https://store-images.s-microsoft.com/image/apps.4139.14196316472723985.7523d121-e380-4e23-bc30-f93b967f2280.419a8fef-79d9-4bd5-b12a-359ca4fc3692?q=90&w=480&h=270',
      link: 'https://store.steampowered.com/app/1566880/SWORD_ART_ONLINE_Last_Recollection/',
      label: 'Veja mais'
    },
    {
        title: 'Honkai: Star Rail',
        description: 'Honkai: Star Rail é um RPG de aventura espacial onde você embarca em uma jornada intergaláctica para explorar planetas, enfrentar inimigos e desvendar os mistérios do universo.',
        image: 'https://webstatic.hoyoverse.com/upload/op-public/2023/09/14/3c862d085db721a5625b6e12649399bc_8067514115196038699.png',
        link: 'https://hsr.hoyoverse.com/pt-pt/',
        label: 'Veja mais'
    },
    {
        title: 'Genshin Impact',
        description: 'Genshin Impact é um RPG de ação em mundo aberto onde você explora o vasto continente de Teyvat, enfrenta inimigos e descobre segredos enquanto busca por seu irmão perdido.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL2vzkJxRDEbmnkeh8M1uqIY4G3Dfck2EHfQ&s',
        link: 'https://genshin.hoyoverse.com/pc-launcher/?utm_source=GS-LA-PC-X-search-keywords-classic-20230128&mhy_trace_channel=ga_channel&new=1&gad_source=1&gad_campaignid=19624069103&gbraid=0AAAAABgn-bqWIb54fkJbyaAC_EsZ7AS7d&gclid=EAIaIQobChMIt5Oa7IXukwMVuy1ECB32OiMzEAAYASAAEgKsFfD_BwE#/',
        label: 'Veja mais'
    },
    {
        title: 'Sword art online: Fatal bullet',
        description: 'Sword Art Online: Fatal bullet é um jogo de ação em mundo aberto baseado na série Sword Art Online, onde você enfrenta inimigos e desvenda segredos em um universo virtual.',
        image: 'https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/store/software/switch/70010000018852/c1d87cea8a75d5ec6c90745582ec5a7924b17c8e9d9ee499a687e559f7c931e0',
        link: 'https://store.steampowered.com/app/800450/Sword_Art_Online_Fatal_Bullet__Season_Pass/',
        label: 'Veja mais'
    },
    {
        title: 'Super meat boy',
        description: 'Super Meat Boy é um jogo de plataforma independente que oferece desafios intensos e precisão exigida para completar seus níveis.',
        image: 'https://cdn1.epicgames.com/offer/buffalo/supermeatboy_2560x1440-790f83f4a23709b6bf82cb3c22017b47',
        link: 'https://store.steampowered.com/app/40800/Super_Meat_Boy/',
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
