import React from "react";
import S from "./voluntariado.module.scss";
import mutirao from "../../assets/images/mutirao.png";
import aulas from "../../assets/images/aulas.png";
import esportes from "../../assets/images/esportes.png";

const Voluntariado = () => {
  return (
    <main className={S.main}>
      <h1>Voluntariado</h1>
      <section className={S.cardsbox}>
        <article className={S.cards}>
          <div className={S.img}>
            <img src={mutirao} alt="imagem de mãos segurando as caixas" />
          </div>
          <h2>Mutirão de reciclagem </h2>
          <p>
            Coletar materiais recicláveis e orientar sobre descarte consciente.
          </p>
          <button> Quero Participar </button>
        </article>
        <article className={S.cards}>
          <div className={S.img}>
            <img src={aulas} alt="imagem de alunos estudando" />
          </div>
          <h2>Aulas de Tecnologia</h2>
          <p>
            Ensinar noções básicas de informática, internet segura e
            programação. Preparar jovens para o mercado de trabalho digital.
          </p>
          <button>Quero Participar</button>
        </article>
        <article className={S.cards}>
          <div className={S.img}>
            <img src={esportes} alt="imagem de jovens fazendo exercicio" />
          </div>
          <h2>Esporte e Inclusão</h2>
          <p>
            Organizar treinos e jogos que incentivem a participação de todos.
            Promover disciplina, saúde e trabalho em equipe entre jovens.
          </p>
          <button> Quero Participar </button>
        </article>
      </section>
    </main>
  );
};

export default Voluntariado;
