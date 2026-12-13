
const Busca = (props) => {

    return (
        <div className="busca">

            <input
                type="text"
                placeholder="Campo de busca no cardápio"
                value={props.busca}
                onChange={(evento) =>
                    props.setBusca(evento.target.value)
                }
            />

        </div>
    );

}

export default Busca;