const Gato = ({ imagem, nome, descricao }) => {
    const urlImagem = `https://raw.githubusercontent.com/Felipe-Lindao/kitten-coffee-dados/main/Imagens/Gatinhos/${imagem}`;

    return (
        <div className="gato">
            <img src={urlImagem} alt={nome} />
            <h3>{nome}</h3>
            <p>{descricao}</p>
        </div>
    );
};

export default Gato;