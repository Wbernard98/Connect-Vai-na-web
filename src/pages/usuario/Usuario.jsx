import React from 'react';
import S from './usuario.module.scss';


const Usuario = () => {
  return (
    <main className={S.usuarioContainer}>
      <section className={S.perfilCard}>
        <div className={S.fotoArea}>
          <img src="https://avatars.githubusercontent.com/u/94759624?v=4"alt="Wellington Bernardes" />
        </div>
        
        <div className={S.infoArea}>
          <div className={S.headerInfo}>
            <h1>Wellington Bernardes</h1>
            <span className={S.statusBadge}>Voluntário Ativo</span>
          </div>
          
          <p className={S.bio}>
            Apaixonado por fazer a diferença na comunidade. Acredito que pequenas ações podem transformar vidas e estou sempre em busca de novas oportunidades para ajudar.
          </p>
          
          <div className={S.detalhes}>
            <span>📍 São Leopoldo, RS</span>
            <span>✉️ wellington@email.com</span>
            <span>📅 Membro desde Janeiro 2026</span>
          </div>

          <div className={S.tags}>
            <span>Educação</span>
            <span>Meio Ambiente</span>
            <span>Apoio Social</span>
            <span>Design</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Usuario;