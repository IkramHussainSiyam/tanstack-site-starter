export default function Card() {
  return (
    <article className="card">
      <h3>Card Title 1</h3>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit ducimus nam ipsa accusamus
        architecto excepturi dolor placeat error quisquam accusantium?
      </p>
    </article>
  );
}

css`
  @layer components {
    .card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;

      :is(h2, h3, h4) {
        font-size: 2rem;
        font-family: "Manrope";
      }

      p {
        color: gainsboro;
      }
    }
  }
`;
