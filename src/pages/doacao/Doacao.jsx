import Instituto from '../../assets/images/instituto.png';
import Projeto from '../../assets/images/projeto.png';
import Futuro from '../../assets/images/futuro.png';
import S from './doacao.module.scss';

const Doacao = () =>{
  return(
    <main className={S.doacao}>
      <h1> Doação</h1>
      <section className={S.cardsbox}>
        <article className={S.cards}>
          <div className={S.img}>
            <img src={Projeto} alt="imagem de mãos seguras na caixa" />
          </div>
          <h2>Instituto Grande Família</h2>
          <p>Contribua com alimentos não perecíveis e ajude famílias em situação de vulnerabilidade.</p>
          <button>Quero Doar</button>
        </article>
        <article className={S.cards}>
          <div className={S.img}>
            <img src={Futuro} alt="imagem de mãos seguras na caixa" />
          </div>
          <h2>Projeto Futuro na Escola</h2>
          <p>Doe livros, cadernos, lápis, mochilas e canetas para ajudar jovens a continuarem seus estudos com mais estrutura.</p>
          <button>Quero Doar</button>
        </article>
        <article className={S.cards}> 
          <div className={S.img}>
            <img src={Instituto} alt="imagem de mãos seguras na caixa" />
          </div>
          <h2>Instituto Conecta Jovem</h2>
          <p>Doe computadores usados, tablets ou celulares em bom estado para permitir que jovens tenham acesso ao mundo digital e novas oportunidades.</p>
          <button>Quero Doar</button>
        </article>
      </section>
    </main>
  
  )
}
export default Doacao;