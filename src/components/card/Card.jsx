import "./Card.scss";

const Card = ({ senator, onClick }) => {
    return (
        <article className="card" onClick={onClick}>
            <h3>{senator.name}</h3>
            <img src={senator.avatar_url} alt="Imagem do candidato" />
            <section className="card-descriptions">
                <p><span>Nome Completo:</span> {senator.full_name}</p>
                <p><span>Estado:</span> {senator.UF}</p>
                <p><span>Partido:</span> {senator.party}</p>
                <p><span>Gênero:</span> {senator.gender}</p>
            </section>
        </article>
    )
}

export default Card;