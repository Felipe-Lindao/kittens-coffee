const Produto = (props) => {
    const urlImagem = props.imagem.startsWith("http")
        ? props.imagem
        : `https://raw.githubusercontent.com/Felipe-Lindao/kitten-coffee-dados/main/Imagens/Produtos/${props.imagem}`;

    return (
        <div className="produto">
            <img src={urlImagem} alt={props.nome} />
            <h2>{props.nome}</h2>
            <p>{props.descricao}</p>
            <strong>
                R$ {props.preco.toFixed(2).replace(".", ",")}
            </strong>
        </div>
    );
};

export default Produto;