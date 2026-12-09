# Frontend Mentor - FAQ accordion solution

This is a solution to the [FAQ accordion challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Hide/Show the answer to a question when the question is clicked
- Navigate the questions and hide/show answers using keyboard navigation alone
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

I learned to use the aria-expanded attribute to let screen readers know if a 
button is expanded or not. I also made use of aria-controls to let screen readers know which element is controlled by the button.

```jsx
<div className="question-group">
  <div className={openIndex === 0 ? "question-header" : "question-header closed"}
       onClick={() => handleOpenIndex(0)}>
    <h2>What is Frontend Mentor, and how will it help me?</h2>
    <button type="button" aria-expanded={openIndex === 0} aria-label="Toggle answer" aria-controls="faq-answer-0"><img
      src={openIndex === 0 ? iconMinus : iconPlus}
      alt=""/></button>
  </div>
  <p className={openIndex === 0 ? "open" : ""} id="faq-answer-0">
    Frontend Mentor offers realistic coding challenges to help developers improve their
    frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for
    all levels and ideal for portfolio building.
  </p>
</div>
```

I used a helper function to allow an open button to be closed when clicked again.

```jsx
const handleOpenIndex = (index) => {
  if (index === openIndex) {
    setOpenIndex(null)
    return
  }
  setOpenIndex(index);
}
```

### Continued development

In the future I plan to continue working on accessibility and usability of my 
projects. I also want to improve my understanding of React as I go.

## Author

- Website - [Ryan Wells](https://ryanwells.io)
- Frontend Mentor - 
  [@ryanwells-rwc](https://www.frontendmentor.io/profile/ryanwells-rwc)