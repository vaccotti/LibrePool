import React, { useState } from 'react';
import AppleStyleCard from './AppleStyleCard';

const FAQSection = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  
  const faqs = [
    {
      question: "¿Qué es LibrePool?",
      answer: "LibrePool es un pool de minería Bitcoin de código abierto, sin comisiones ni tasas ocultas, diseñado para dar libertad y control total a los mineros, especialmente en Latinoamérica."
    },
    {
      question: "¿Cómo configuro mi minero para conectarlo a LibrePool?",
      answer: "Después de registrarte, obtendrás un nombre de usuario en formato librepool.[usuario].[máquina]. Configura tu minero con este usuario, contraseña 'x' y los puertos 3333 (principal) o 5555 (respaldo)."
    },
    {
      question: "¿Qué tipos de mineros son compatibles?",
      answer: "LibrePool es compatible con todos los mineros ASIC modernos (Antminer, Whatsminer, etc.), NerdMiners, y rigs de GPU configurados para minar Bitcoin."
    },
    {
      question: "¿Cómo se distribuyen las recompensas?",
      answer: "Utilizamos el método PPLNS (Pay Per Last N Shares) que recompensa la lealtad y consistencia. Las recompensas se distribuyen proporcionalmente basadas en la contribución de hashrate durante un período determinado."
    },
    {
      question: "¿Cuándo recibo mis pagos?",
      answer: "Los pagos se procesan automáticamente cada 24 horas para saldos superiores al mínimo de pago (0.001 BTC). Puedes configurar un umbral personalizado en tu perfil."
    }
  ];
  
  const toggleFAQ = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };
  
  const faqItemStyle = {
    marginBottom: '15px',
    borderBottom: '1px solid #F5F5F7',
    paddingBottom: '15px',
  };
  
  const questionStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '10px 0',
  };
  
  const questionTextStyle = {
    fontWeight: '500',
    fontSize: '16px',
  };
  
  const iconStyle = {
    fontSize: '18px',
    transition: 'transform 0.3s ease',
  };
  
  const answerStyle = (isExpanded) => ({
    fontSize: '14px',
    color: '#86868B',
    padding: '0 0 10px',
    maxHeight: isExpanded ? '500px' : '0',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    opacity: isExpanded ? 1 : 0,
  });
  
  return (
    <AppleStyleCard title="Preguntas Frecuentes">
      {faqs.map((faq, index) => (
        <div key={index} style={faqItemStyle}>
          <div 
            style={questionStyle}
            onClick={() => toggleFAQ(index)}
          >
            <div style={questionTextStyle}>{faq.question}</div>
            <div 
              style={{
                ...iconStyle,
                transform: expandedIndex === index ? 'rotate(45deg)' : 'rotate(0)',
              }}
            >
              +
            </div>
          </div>
          <div style={answerStyle(expandedIndex === index)}>
            {faq.answer}
          </div>
        </div>
      ))}
    </AppleStyleCard>
  );
};

export default FAQSection;

// DONE