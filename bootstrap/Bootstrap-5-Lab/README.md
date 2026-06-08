# Bootstrap 5 Laboratory Project Report

## 1. Aim
The aim of this project is to understand and practically apply the Bootstrap 5 front-end framework. The laboratory exercises are designed to teach responsive grid layouts, flexbox utilities, component styling (such as forms, navbars, buttons, and cards), visibility management, positioning, icons, JavaScript plugins (modals and accordions), and advanced customization using Sass and npm.

## 2. Procedure
The project was executed by completing 19 structured exercises sequentially:
1. **Setup & Structure:** Linked Bootstrap 5 via CDN and established the project directory.
2. **Grid Layout:** Implemented `.container`, `.row`, and `.col-*` classes to construct responsive layouts that adapt to mobile, tablet, and desktop viewports.
3. **Flexbox & Alignment:** Used flexbox utility classes to align and reorder elements dynamically.
4. **Typography & Forms:** Styled text using typography utilities and constructed realistic Registration and Login forms (including floating labels).
5. **Components:** Integrated navigation bars, buttons, standard cards, and flex-based media objects.
6. **Utilities:** Applied margin, padding, color backgrounds, borders, shadow, and visibility classes to improve the UI aesthetic.
7. **Positioning & Icons:** Fixed footers to the viewport bottom, positioned badges absolutely, and integrated Bootstrap Icons via CDN.
8. **JavaScript Plugins:** Implemented interactive components including a Modal popup and a collapsible Accordion using `bootstrap.bundle.min.js`.
9. **Sass Customization:** Initialized an npm project (`package.json`), installed Sass and Bootstrap locally, created `_variables.scss` to override default styling (e.g., primary color), and compiled a custom stylesheet using an npm script.

## 3. Result
All 19 exercises were successfully implemented. The resulting HTML files demonstrate a comprehensive application of Bootstrap 5 principles. The components are fully responsive, the JavaScript plugins function correctly without writing custom JS, and the foundational environment for Sass-based customization has been established and documented.

---

## 4. Viva Questions and Answers

**Q1: What is Bootstrap 5?**  
*A: Bootstrap 5 is a popular, free, open-source CSS framework directed at responsive, mobile-first front-end web development.*

**Q2: How does Bootstrap 5 differ from Bootstrap 4?**  
*A: Bootstrap 5 removed the dependency on jQuery, dropped support for older browsers like IE11, updated its grid system, added utility APIs, and provided its own SVG icon library.*

**Q3: What is the purpose of the `.container` class?**  
*A: It provides a responsive, fixed-width or fluid-width container that centers and pads your site's content.*

**Q4: Explain the Bootstrap grid system.**  
*A: It uses a 12-column layout utilizing Flexbox. It scales up to 12 columns as the device or viewport size increases using classes like `.col-sm-`, `.col-md-`, etc.*

**Q5: What does `col-md-6` mean?**  
*A: It means the column will span 6 out of 12 available columns (i.e., 50% width) on medium-sized screens (tablets) and larger.*

**Q6: Why do we include `bootstrap.bundle.min.js` instead of just `bootstrap.min.js`?**  
*A: The bundle includes Popper.js, which is required for tooltips, popovers, and dropdowns to function correctly.*

**Q7: How do you vertically center an item in a Bootstrap row?**  
*A: By applying the `align-items-center` flexbox utility class to the parent `.row` container.*

**Q8: What is a contextual class?**  
*A: Classes like `primary`, `success`, `danger`, and `warning` that apply semantic colors to elements (e.g., `btn-primary`, `bg-danger`).*

**Q9: How do you make an image responsive in Bootstrap 5?**  
*A: By applying the `.img-fluid` class, which applies `max-width: 100%;` and `height: auto;`.*

**Q10: What class is used to create a floating label in a form?**  
*A: The `.form-floating` class wrapper around the input and label.*

**Q11: How do you hide an element exclusively on mobile screens?**  
*A: By using the classes `.d-none .d-md-block`.*

**Q12: What replaced the `.media` object class in Bootstrap 5?**  
*A: Standard Flexbox utilities (e.g., `d-flex`, `flex-shrink-0`, `flex-grow-1`) replaced the dedicated media object classes.*

**Q13: How can you apply a margin to the top of an element?**  
*A: By using the `mt-*` classes (e.g., `mt-3`, `mt-5`).*

**Q14: What is the purpose of `position-absolute`?**  
*A: It removes the element from the normal document flow and positions it relative to its closest positioned ancestor (usually an element with `position-relative`).*

**Q15: How do you make a button look like an outline rather than solid?**  
*A: By using the `.btn-outline-*` classes (e.g., `.btn-outline-primary`).*

**Q16: What is a Modal in Bootstrap?**  
*A: A modal is a dialog box/popup window that is displayed on top of the current page content.*

**Q17: What does the `data-bs-toggle` attribute do?**  
*A: It tells the Bootstrap JavaScript plugin what action to perform, such as toggling a modal, collapse, or dropdown.*

**Q18: Why customize Bootstrap using Sass rather than standard CSS?**  
*A: Sass allows you to modify Bootstrap's core variables (like colors, fonts, and spacing) before compilation, resulting in a cleaner output without having to write extensive CSS overrides.*

**Q19: In the Sass setup, why is `_variables.scss` imported before `bootstrap.scss`?**  
*A: Because Bootstrap 5 uses `!default` flags for its variables. Importing our custom variables first ensures they override the defaults during compilation.*

**Q20: What npm command was configured to compile the Sass?**  
*A: In the `package.json`, we configured `"compile:sass": "sass scss/custom.scss css/custom.css"` which uses the Dart Sass CLI to compile the styles.*
