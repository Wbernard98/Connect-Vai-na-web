import React from "react";
import Acompanhamento from "../../assets/images/acompanhamento.png";
import Mentorias from "../../assets/images/mentorias.png";
import Experiencia from "../../assets/images/experiencia.png";
import S from "./Mentoria.module.scss";

const Mentoria = () => {
  return (
    <main className={S.main}>
      <h1> Mentoria</h1>
      <section className={S.cardsbox}>
        <article className={S.cards}>
          <div className={S.img}>
            <img
              src={Mentorias}
              alt="imagem de jovens sentrados em cadeiras"
            />
          </div>
          <h2>Mentoria de Carreira e Emprego</h2>
          <p>
            Orientação sobre currículo, entrevistas e primeiros passos no mercado de trabalho.
          </p>
          <button>Quero Participar</button>
        </article>
        <article className={S.cards}>
          <div className={S.img}>
            <img src={Experiencia} alt="imagem de pessoas usando computador" />
          </div>
          <h2>Compartilhe Experiência</h2>
          <p>
            Oriente jovens e profissionais iniciantes em sua área.
          </p>
          <button>Quero Participar</button>
        </article>
        <article className={S.cards}>
          <div className={S.img}>
            <img
              src={Acompanhamento}
              alt="imagem de pessoas conversando sobre carreira"
            />
          </div>
          <h2>Acompanhamento</h2>
          <p>
            Participe como guia em jornadas de aprendizado e desenvolvimento.
          </p>
          <button>Quero Participar</button>
        </article>
      </section>
    </main>
  );
};
export default Mentoria;