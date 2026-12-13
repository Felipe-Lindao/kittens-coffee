
const Inicio = ({ fonte, alt }) => {
    return (
        <div className="inicio">
            <h1>Bem-vindo à Kitten's Coffee!</h1>
            <h2>Um café especial na companhia dos nossos gatinhos!</h2>
            <div className="corpoInicio">
                <div className="corpoEsquerda">
                    <img src={fonte} alt={alt} />
                </div>
                <div className="corpoDireita">
                    <p>
                        A Kitten's Coffee é uma cafeteria especial,
                        onde o aroma de um bom café se encontra com
                        a companhia encantadora dos nossos gatinhos.
                        Aqui, você pode aproveitar deliciosas bebidas
                        e sobremesas em um ambiente aconchegante,
                        tranquilo e cheio de carinho. Nosso objetivo
                        é proporcionar momentos agradáveis, unindo
                        o prazer de uma boa experiência gastronômica
                        ao amor pelos animais.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Inicio;