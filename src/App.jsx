import './App.scss'
import iconStar from './assets/icons/icon-star.svg'
import iconMinus from './assets/icons/icon-minus.svg'
import iconPlus from './assets/icons/icon-plus.svg'
import {useState} from "react";

const App = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const handleOpenIndex = (index) => {
    if (index === openIndex) {
      setOpenIndex(null)
      return
    }
    setOpenIndex(index);
  }

  return (
    <main>
      <header>
        <img src={iconStar} alt=""/>
        <h1>FAQs</h1>
      </header>

      <div className="question-group">
        <div className={openIndex === 0 ? "question-header" : "question-header closed"}
             onClick={() => handleOpenIndex(0)}>
          <h2>What is Frontend Mentor, and how will it help me?</h2>
          <button type="button" aria-expanded={openIndex === 0} aria-label="Toggle answer: What is Frontend Mentor, and how will it help me?" aria-controls="faq-answer-0"><img
            src={openIndex === 0 ? iconMinus : iconPlus}
             alt=""/></button>
        </div>
        <p className={openIndex === 0 ? "open" : ""} id="faq-answer-0" aria-hidden={openIndex !== 0}>
          Frontend Mentor offers realistic coding challenges to help developers improve their
          frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for
          all levels and ideal for portfolio building.
        </p>
      </div>

      <div className="question-group">
        <div className={openIndex === 1 ? "question-header" : "question-header closed"}
             onClick={() => handleOpenIndex(1)}>
          <h2>Is Frontend Mentor free?</h2>
          <button type="button" aria-expanded={openIndex === 1} aria-label="Toggle answer: Is Frontend Mentor free?" aria-controls="faq-answer-1"><img
            src={openIndex === 1 ? iconMinus : iconPlus}
             alt=""/></button>
        </div>
        <p className={openIndex === 1 ? "open" : ""} id="faq-answer-1" aria-hidden={openIndex !== 1}>
          Yes, Frontend Mentor offers both free and premium coding challenges, with the free
          option providing access to a range of projects suitable for all skill levels.
        </p>
      </div>

      <div className="question-group">
        <div className={openIndex === 2 ? "question-header" : "question-header closed"}
             onClick={() => handleOpenIndex(2)}>
          <h2>Can I use Frontend Mentor projects in my portfolio?</h2>
          <button type="button" aria-expanded={openIndex === 2} aria-label="Toggle answer: Can I use Frontend Mentor projects in my portfolio?" aria-controls="faq-answer-2"><img
            src={openIndex === 2 ? iconMinus : iconPlus}
             alt=""/></button>
        </div>
        <p className={openIndex === 2 ? "open" : ""} id="faq-answer-2" aria-hidden={openIndex !== 2}>
          Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent
          way to showcase your skills to potential employers!
        </p>
      </div>

      <div className="question-group">
        <div className="question-header" onClick={() => handleOpenIndex(3)}>
          <h2>How can I get help if I'm stuck on a Frontend Mentor challenge?</h2>
          <button type="button" aria-expanded={openIndex === 3} aria-label="Toggle answer: How can I get help if I'm stuck on a Frontend Mentor challenge?" aria-controls="faq-answer-3"><img
            src={openIndex === 3 ? iconMinus : iconPlus}
             alt=""/></button>
        </div>
        <p className={openIndex === 3 ? "open" : ""} id="faq-answer-3" aria-hidden={openIndex !== 3}>
          The best place to get help is inside Frontend Mentor's Discord community. There's a help
          channel where you can ask questions and seek support from other community members.
        </p>
      </div>
    </main>
  )
}

export default App
