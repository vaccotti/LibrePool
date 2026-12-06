const BitcoinTheme = () => {
  return (
    <style>{`
      :root {
        --bitcoin-orange: #f7931a;
        --bitcoin-dark: #0d0d0d;
        --bitcoin-light: #ffffff;
        --bitcoin-gray: #4d4d4d;
      }

      body {
        font-family: 'Source Sans Pro', sans-serif;
        background-color: var(--bitcoin-dark);
        color: var(--bitcoin-light);
        margin: 0;
        padding: 0;
      }

      h1,
      h2,
      h3,
      h4 {
        color: var(--bitcoin-orange);
      }

      a,
      button {
        color: var(--bitcoin-orange);
      }

      button:hover {
        opacity: 0.9;
      }

      input,
      select {
        background-color: var(--bitcoin-dark);
        border: 1px solid var(--bitcoin-gray);
        color: var(--bitcoin-light);
        padding: 0.5rem;
        border-radius: 4px;
      }
    `}</style>
  );
};

export default BitcoinTheme;
