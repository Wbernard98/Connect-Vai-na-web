import Carreira from "../../assets/images/carreira.png";
import Tecnologia from "../../assets/images/tecnologia.png";
import Emponderando from "../../assets/images/emponderando.png";
import S from "./Eventos.module.scss";


const Eventos = () => {
  return (
    <main className={S.main}>
      <h1> Eventos & Palestras</h1>
      <section className={S.cardsbox}>
        <article className={S.cards}>
          <div className={S.img}>
            <img
              src={Emponderando}
              alt="imagem de pessoas"
            />
          </div>
          <h2>Empoderando Jovens para o Futuro</h2>
          <p>
            Atividade: Palestra motivacional sobre liderança jovem e
            transformação social. Impacto: Inspirar adolescentes a se tornarem
            agentes de mudança em suas comunidades.
          </p>
          <button>Quero Participar</button>
        </article>
        <article className={S.cards}>
          <div className={S.img}>
            <img src={Tecnologia} alt="imagem de pessoas com computador" />
          </div>
          <h2>Tecnologia que Transforma</h2>
          <p>
            Atividade: Workshop de introdução à programação e inovação digital.
            Impacto: Preparar jovens para o mercado de trabalho através da
            tecnologia.
          </p>
          <button>Quero Participar</button>
        </article>
        <article className={S.cards}>
          <div className={S.img}>
            <img
              src={Carreira}
              alt="imagem de entrevistas de profissionais de RH"
            />
          </div>
          <h2>Carreira e Primeiro Emprego</h2>
          <p>
            Atividade: Palestra com profissionais de RH sobre como preparar
            currículo, entrevistas e postura no mercado. Impacto: Ajudar jovens
            a conquistar oportunidades de trabalho.
          </p>
          <button>Quero Participar</button>
        </article>
      </section>
    </main>
  );
};
export default Eventos;
