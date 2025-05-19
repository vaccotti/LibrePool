import React from 'react';

const BitcoinTheme = () => {
  return (
    <style jsx global>{`
      :root {
        --bitcoin-orange: #F7931A;
        --bitcoin-dark: #0D0D0D;
        --bitcoin-light: #FFFFFF;
        --bitcoin-gray: #4D4D4D;
      }
      
      body {
        font-family: 'Source Sans Pro', sans-serif;
        background-color: var(--bitcoin-dark);
        color: var(--bitcoin-light);
        margin: 0;
        padding: 0;
      }
      
      h1, h2, h3, h4 {
        color: var(--bitcoin-orange);
      }
      
      a, button {
        color: var(--bitcoin-orange);
      }
      
      button:hover {
        opacity: 0.9;
      }
      
      input, select {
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