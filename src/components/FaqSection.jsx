import { useState } from 'react';
import './FaqSection.css';

const FAQ_ITEMS = [
  {
    id: 'barber',
    question: 'ЯК ОБРАТИ БАРБЕРА?',
    answer:
      'Орієнтуйся на стиль стрижок у портфоліо майстра та комфорт у спілкуванні. Якщо не впевнений — обери вільний слот у FORMA (Угорники) або LAGOM (Каскад), і наш майстер підлаштується під твій запит.',
  },
  {
    id: 'style',
    question: 'ЧИ ДОПОМАГАЄТЕ ВИ ОБРАТИ СТРИЖКУ?',
    answer:
      'Так, перед початком роботи барбер оцінює форму голови, структуру та густоту волосся, а також твій щоденний стиль і те, скільки часу ти готовий витрачати на укладку.',
  },
  {
    id: 'price',
    question: 'ЧОМУ ВАРТІСТЬ РІЗНА?',
    answer:
      'Ціна залежить від категорії та досвіду майстра, складності роботи та обраного комплексу послуг (наприклад, стрижка, оформлення бороди або комбо).',
  },
  {
    id: 'booking',
    question: 'ЧИ ПОТРІБЕН ПОПЕРЕДНІЙ ЗАПИС?',
    answer:
      'Краще записатися заздалегідь онлайн або зателефонувати в потрібну локацію, щоб гарантувати зручний час без очікування.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <h2 className="faq-title">ПОШИРЕНІ ЗАПИТАННЯ</h2>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    ↓
                  </span>
                </button>

                <div className="faq-panel">
                  <div className="faq-panel-inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}