'use client';
import { useState } from 'react';
import styles from '../../styles/homestyle/FAQAccordion.module.css';

const faqData = [
  {
    question: 'How does Credit Genie work?',
    answer:
      "lorem ipsum dolor amet, entah lah.",
  },
  {
    question: 'How much does the Credit Genie app cost?',
    answer: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
  },
  {
    question: 'Who can use the Credit Genie app?',
    answer: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ',
  },
  {
    question: 'Do you really love children that much Riz?',
    answer: 'YES, I DO LOVE CHILDREN!!!!!!',
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.header}>
        <h2>FAQs</h2>
        <p>Questions? We’ve got answers.</p>
        <button className={styles.button}>Visit the help center</button>
      </div>
      <div className={styles.accordion}>
        {faqData.map((item, index) => (
          <div key={index} className={styles.item}>
            <div className={styles.questionRow} onClick={() => toggleIndex(index)}>
              <h3>{item.question}</h3>
              <span className={styles.icon}>
                {openIndex === index ? '×' : '+'}
              </span>
            </div>
            {openIndex === index && (
              <div className={styles.answer}>
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
