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
        <div className="question-header">
          <h2>What is Frontend Mentor, and how will it help me?</h2>
          <button type="button" onClick={() => handleOpenIndex(0)}><img src={openIndex === 0 ? iconMinus : iconPlus} alt=""/></button>
        </div>
        <p className={openIndex === 0 ? "open" : ""}>
          Frontend Mentor offers realistic coding challenges to help developers improve their
          frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for
          all levels and ideal for portfolio building.
        </p>
      </div>

      <div className="question-group">
        <div className="question-header">
          <h2>Is Frontend Mentor free?</h2>
          <button type="button" onClick={() => handleOpenIndex(1)}><img src={openIndex === 1 ? iconMinus : iconPlus} alt=""/></button>
        </div>
        <p className={openIndex === 1 ? "open" : ""}>
          Yes, Frontend Mentor offers both free and premium coding challenges, with the free
          option providing access to a range of projects suitable for all skill levels.
        </p>
      </div>

      <div className="question-group">
        <div className="question-header">
          <h2>Can I use Frontend Mentor projects in my portfolio?</h2>
          <button type="button" onClick={() => handleOpenIndex(2)}><img src={openIndex === 2 ? iconMinus : iconPlus} alt=""/></button>
        </div>
        <p className={openIndex === 2 ? "open" : ""}>
          Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent
          way to showcase your skills to potential employers!
        </p>
      </div>

      <div className="question-group">
        <div className="question-header">
          <h2>How can I get help if I'm stuck on a Frontend Mentor challenge?</h2>
          <button type="button" onClick={() => handleOpenIndex(3)}><img src={openIndex === 3 ? iconMinus : iconPlus} alt=""/></button>
        </div>
        <p className={openIndex === 3 ? "open" : ""}>
          The best place to get help is inside Frontend Mentor's Discord community. There's a help
          channel where you can ask questions and seek support from other community members.
        </p>
      </div>
    </main>
  )
}

export default App
