/* =========================================================
   Grade 12 Advanced Functions – Interactive Glossary
   Unit 1: Chapter 5 (Rational Functions, Equations, and Inequalities)
   Unit 2: Chapter 7 (Trigonometric Identities and Equations)
   Source of definitions and problems: Nelson Advanced Functions 12

   Math markup used in the text below:
     #f{numerator}{denominator}  -> a fraction with a division bar
     #r{expression}              -> a square root with a radical sign
     **text**                    -> bold text
   A line that starts with "= " is centred (used for equations).
   ========================================================= */

/* ---------------------------------------------------------
   1. GLOSSARY DATA (organized with JavaScript objects)
   --------------------------------------------------------- */

const units = {
  unit1: "Unit 1 – Chapter 5: Rational Functions, Equations, and Inequalities",
  unit2: "Unit 2 – Chapter 7: Trigonometric Identities and Equations"
};

const glossary = [
  /* ===================== UNIT 1 – CHAPTER 5 ===================== */
  {
    unit: "unit1",
    term: "Rational Function",
    page: "p. 258 (Lesson 5.2, margin definition)",
    definition: [
      `a function that can be expressed as`,
      `= f(x) = #f{p(x)}{q(x)}`,
      `where p(x) and q(x) are polynomial functions, q(x) ≠ 0 (e.g.,`,
      `= f(x) = #f{3x² − 1}{x + 1}, x ≠ −1,   and   f(x) = #f{1 − x}{x²}, x ≠ 0,`,
      `are rational functions, but`,
      `= f(x) = #f{1 + x}{#r{2 − x}}, x ≠ 2,`,
      `is not because its denominator is not a polynomial)`
    ],
    problemSource: "Chapter Review, p. 308, #4",
    problem: [
      `The population of locusts in a Prairie town over the last 50 years is modelled by the function`,
      `= f(x) = #f{75x}{x² + 3x + 2}`,
      `The locust population is given in hundreds of thousands. Describe the locust population in the town over time, where x is time in years.`
    ],
    solution: [
      `**Step 1.** Factor the denominator.`,
      `= f(x) = #f{75x}{(x + 1)(x + 2)}`,
      `**Step 2.** Domain in context: 0 ≤ x ≤ 50. The denominator is zero at x = −1 and x = −2, which are outside this domain, so the model has no breaks.`,
      `**Step 3.** Starting value:`,
      `= f(0) = #f{75(0)}{(0 + 1)(0 + 2)} = #f{0}{2} = 0`,
      `**Step 4.** End behaviour: the degree of the numerator (1) is less than the degree of the denominator (2), so y = 0 is a horizontal asymptote.`,
      `**Step 5.** Table of values (in hundred thousands): f(1) = 12.50, f(1.41) = 12.87, f(2) = 12.50, f(5) = 8.93, f(10) = 5.68, f(25) = 2.67, f(50) = 1.41.`,
      `**Step 6.** The values rise and then fall between x = 1 and x = 2, so the peak is in that interval. Zoom in with more values:`,
      `= f(1.2) ≈ 12.784     f(1.3) ≈ 12.846     f(1.4) ≈ 12.868     f(1.5) ≈ 12.857     f(1.6) ≈ 12.821`,
      `The largest value is about 12.87, when x ≈ 1.4. Values around 1.41 also give about 12.87.`,
      `**Answer:** The population grows quickly to a peak of about 1 287 000 locusts after about 1.4 years. After that it declines steadily, to about 141 000 after 50 years. It keeps approaching 0 (the horizontal asymptote) but never reaches it.`
    ],
    challengeSource: "p. 274, #14 a) to c)",
    challenge: [
      `Let`,
      `= f(x) = #f{3x − 1}{x² − 2x − 3},     g(x) = #f{x³ + 8}{x² + 9},`,
      `= h(x) = #f{x³ − 3x}{x + 1},     m(x) = #f{x² + x − 12}{x² − 4}`,
      `a) Which of these rational functions has a horizontal asymptote?`,
      `b) Which has an oblique asymptote?`,
      `c) Which has no vertical asymptote?`
    ]
  },
  {
    unit: "unit1",
    term: "Asymptote",
    page: "p. 606 (Glossary)",
    definition: [
      `A line that the graph of a relation or function gets closer and closer to, but never meets, on some part of its domain`
    ],
    problemSource: "p. 274, #9",
    problem: [
      `The function`,
      `= I(t) = #f{15t + 25}{t}`,
      `gives the value of an investment, in thousands of dollars, over t years.`,
      `a) What is the value of the investment after 2 years?`,
      `b) What is the value of the investment after 1 year?`,
      `c) What is the value of the investment after 6 months?`,
      `d) There is an asymptote on the graph of the function at t = 0. Does this make sense? Explain why or why not.`,
      `e) Choose a very small value of t (a value near zero). Calculate the value of the investment at this time. Do you think that the function is accurate at this time? Why or why not?`,
      `f) As time passes, what will the value of the investment approach?`
    ],
    solution: [
      `First rewrite the function by dividing each term by t:`,
      `= I(t) = #f{15t}{t} + #f{25}{t} = 15 + #f{25}{t}`,
      `**a)** Value after 2 years:`,
      `= I(2) = #f{15(2) + 25}{2} = #f{55}{2} = 27.5`,
      `The value is $27 500.`,
      `**b)** Value after 1 year:`,
      `= I(1) = #f{15(1) + 25}{1} = 40`,
      `The value is $40 000.`,
      `**c)** 6 months = 0.5 years:`,
      `= I(0.5) = #f{15(0.5) + 25}{0.5} = #f{32.5}{0.5} = 65`,
      `The value is $65 000.`,
      `**d)** The vertical asymptote is at t = 0 because the denominator is 0 there and the numerator (25) is not. This does not make sense in reality. An investment starts with a fixed, finite value, but the model says the value becomes extremely large as t gets close to 0.`,
      `**e)** Let t = 0.01:`,
      `= I(0.01) = #f{15(0.01) + 25}{0.01} = #f{25.15}{0.01} = 2515`,
      `That is $2 515 000, which is not accurate. The investment would not be worth millions of dollars after a few days and then drop. The model breaks down near the asymptote.`,
      `**f)** As t gets larger, 25/t gets closer to 0:`,
      `= as t → ∞,   #f{25}{t} → 0,   so I(t) → 15`,
      `The horizontal asymptote is I = 15, so the value approaches $15 000.`
    ],
    challengeSource: "Chapter Review, p. 309, #15",
    challenge: [
      `Describe what happens to the slope of a tangent line on the graph of a rational function as the x-coordinate of the point of tangency`,
      `a) gets closer and closer to the vertical asymptote.`,
      `b) grows larger in both the positive and negative direction.`
    ]
  },
  {
    unit: "unit1",
    term: "Vertical Asymptote",
    page: "p. 611 (Glossary)",
    definition: [
      `An asymptote that takes the form of a vertical line`
    ],
    problemSource: "p. 257, #12",
    problem: [
      `A chemical company is testing the effectiveness of a new cleaning solution for killing bacteria. The test involves introducing the solution into a sample that contains approximately 10 000 bacteria. The number of bacteria remaining, b(t), over time, t, in seconds is given by the equation`,
      `= b(t) = 10 000 · #f{1}{t}`,
      `a) How many bacteria will be left after 20 s?`,
      `b) After how many seconds will only 5000 bacteria be left?`,
      `c) After how many seconds will only one bacterium be left?`,
      `d) This model is not always accurate. Determine what sort of inaccuracies this model might have. Assume that the solution was introduced at t = 0.`,
      `e) Based on these inaccuracies, what should the domain and range of the equation be?`
    ],
    solution: [
      `The function can be written as`,
      `= b(t) = #f{10 000}{t}`,
      `**a)** After 20 s:`,
      `= b(20) = #f{10 000}{20} = 500`,
      `There will be 500 bacteria left.`,
      `**b)** Set b(t) = 5000 and solve:`,
      `= 5000 = #f{10 000}{t}   ⟹   5000t = 10 000   ⟹   t = 2`,
      `Only 5000 bacteria are left after 2 s.`,
      `**c)** Set b(t) = 1 and solve:`,
      `= 1 = #f{10 000}{t}   ⟹   t = 10 000`,
      `One bacterium is left after 10 000 s (about 2 h 47 min).`,
      `**d)** The denominator is 0 at t = 0, so there is a vertical asymptote at t = 0. As t approaches 0, b(t) grows without limit. For example,`,
      `= b(0.5) = #f{10 000}{0.5} = 20 000`,
      `but the sample only had about 10 000 bacteria. The model also gives decimals, such as b(3) ≈ 3333.3, but bacteria are whole numbers. Finally, b(t) never reaches 0 (the horizontal asymptote is b = 0), so the model says the bacteria are never completely killed.`,
      `**e)** The model only makes sense when 1 ≤ b(t) ≤ 10 000, which happens when 1 ≤ t ≤ 10 000.`,
      `= Domain: {t ∈ R | 1 ≤ t ≤ 10 000}      Range: {b ∈ R | 1 ≤ b ≤ 10 000}`
    ],
    challengeSource: "Mid-Chapter Review, p. 277, #8",
    challenge: [
      `For the function`,
      `= f(x) = #f{7x − m}{2 − nx}`,
      `find the values of m and n such that the vertical asymptote is at x = 6 and the x-intercept is 5.`
    ]
  },
  {
    unit: "unit1",
    term: "Horizontal Asymptote",
    page: "p. 608 (Glossary)",
    definition: [
      `An asymptote that takes the form of a horizontal line`
    ],
    problemSource: "p. 274, #10",
    problem: [
      `An amount of chlorine is added to a swimming pool that contains pure water. The concentration of chlorine, c, in the pool at t hours is given by`,
      `= c(t) = #f{2t}{2 + t}`,
      `where c is measured in milligrams per litre. What happens to the concentration of chlorine in the pool during the 24 h period after the chlorine is added?`
    ],
    solution: [
      `**Step 1.** The function has the form (ax + b)/(cx + d), with a = 2 and c = 1. For this form, the horizontal asymptote is the ratio of the leading coefficients:`,
      `= y = #f{a}{c} = #f{2}{1} = 2`,
      `So the horizontal asymptote is c = 2 mg/L.`,
      `**Step 2.** The vertical asymptote, t = −2, is outside the domain t ≥ 0, so it does not affect the pool.`,
      `**Step 3.** Find some values:`,
      `= c(2) = #f{2(2)}{2 + 2} = #f{4}{4} = 1          c(24) = #f{2(24)}{2 + 24} = #f{48}{26} ≈ 1.85`,
      `Other values: c(1) ≈ 0.67, c(6) = 1.50, c(12) ≈ 1.71.`,
      `**Answer:** The concentration starts at 0 mg/L and rises quickly at first, reaching 1 mg/L after only 2 h. After that it increases more and more slowly, reaching about 1.85 mg/L after 24 h. It approaches 2 mg/L (the horizontal asymptote) but never reaches it.`
    ],
    challengeSource: "Mid-Chapter Review, p. 277, #7",
    challenge: [
      `Kevin is trying to develop a reciprocal function to model some data that he has. He wants the horizontal asymptote to be y = 7. He also wants the graph to decrease and approach y = 7 as x approaches infinity, so he chooses the equation`,
      `= y = #f{7x + 6}{x}`,
      `Then he decides that he needs the vertical asymptote to be x = −1, so he changes the equation to`,
      `= y = #f{7x + 6}{x + 1}`,
      `What happened to the graph of Kevin's function? Did it give him the result he wanted? Explain why or why not.`
    ]
  },
  {
    unit: "unit1",
    term: "Oblique Asymptote",
    page: "p. 260 (Lesson 5.2, margin definition)",
    definition: [
      `an asymptote that is neither vertical nor horizontal, but slanted`
    ],
    problemSource: "p. 297, #11",
    problem: [
      `An economist for a sporting goods company estimates the revenue and cost functions for the production of a new snowboard. These functions are`,
      `= R(x) = −x² + 10x     and     C(x) = 4x + 5,`,
      `respectively, where x is the number of snowboards produced, in thousands. The average profit is defined by the function`,
      `= AP(x) = #f{P(x)}{x},`,
      `where P(x) is the profit function. Determine the production levels that make AP(x) > 0.`
    ],
    solution: [
      `**Step 1.** Profit is revenue minus cost:`,
      `= P(x) = R(x) − C(x) = (−x² + 10x) − (4x + 5) = −x² + 6x − 5`,
      `**Step 2.** Write the average profit function. In this context x > 0 (x ≠ 0 is the restriction):`,
      `= AP(x) = #f{−x² + 6x − 5}{x}`,
      `**Step 3.** Divide each term by x. The numerator's degree (2) is one more than the denominator's degree (1), so the graph has an oblique asymptote:`,
      `= AP(x) = #f{−x²}{x} + #f{6x}{x} − #f{5}{x} = −x + 6 − #f{5}{x}`,
      `As x gets large, 5/x → 0, so the graph approaches the oblique asymptote y = −x + 6. This means that at high production levels, the average profit keeps falling along a slanted line and becomes more and more negative.`,
      `**Step 4.** Solve AP(x) > 0. Factor the numerator:`,
      `= −x² + 6x − 5 = −(x² − 6x + 5) = −(x − 1)(x − 5)`,
      `= #f{−(x − 1)(x − 5)}{x} > 0`,
      `**Step 5.** For x > 0 the denominator is positive, and the zeros of the numerator are x = 1 and x = 5. Test each interval:`,
      `= 0 < x < 1:   AP(0.5) = −4.5 < 0          1 < x < 5:   AP(2) = 1.5 > 0          x > 5:   AP(6) ≈ −0.83 < 0`,
      `**Answer:** AP(x) > 0 when 1 < x < 5. The company makes a positive average profit when it produces between 1000 and 5000 snowboards. At exactly 1000 and 5000 snowboards it breaks even, and beyond 5000 the average profit falls toward the oblique asymptote y = −x + 6, so the company loses money.`
    ],
    challengeSource: "p. 274, #13 (adapted)",
    challenge: [
      `Use long division to rewrite`,
      `= f(x) = #f{2x³ − 7x² + 8x − 5}{x − 1}`,
      `in the form`,
      `= f(x) = ax² + bx + c + #f{k}{x − 1}`,
      `What does this tell you about the end behaviour of the function? Write the equations of the asymptotes.`
    ]
  },
  {
    unit: "unit1",
    term: "Point Discontinuity (Hole)",
    page: "p. 276 (Mid-Chapter Review)",
    definition: [
      `If a value of x can be zero in both the numerator and the denominator of a rational function (that is, if the numerator and denominator have a common linear factor), the result is a hole. This type of discontinuity is called a point discontinuity.`
    ],
    problemSource: "Mid-Chapter Review, p. 277, #9 (adapted)",
    problem: [
      `A video game designer is programming the straight path of a moving platform. At x = −2 there is a teleport gate, so the platform must vanish at that one point and reappear right after it. There must be no other gaps and no infinite jump (no vertical asymptote). The game engine only accepts rational functions.`,
      `Create a rational function for the platform's path that has a domain of {x ∈ R | x ≠ −2} and no vertical asymptote. Describe the graph of this function.`
    ],
    solution: [
      `**Step 1.** The only value removed from the domain is x = −2, so the denominator must be zero only at x = −2. Use x + 2 as the denominator.`,
      `**Step 2.** For there to be no vertical asymptote at x = −2, the numerator must also be zero there. So x + 2 must be a common factor, which makes a hole (point discontinuity) instead of an asymptote.`,
      `**Step 3.** Choose a numerator that has x + 2 as a factor, such as x² − 4:`,
      `= f(x) = #f{x² − 4}{x + 2} = #f{(x − 2)(x + 2)}{x + 2}`,
      `**Step 4.** Divide out the common factor:`,
      `= f(x) = x − 2,   x ≠ −2`,
      `**Step 5.** Find the hole by substituting x = −2 into the simplified form:`,
      `= y = −2 − 2 = −4   ⟹   hole at (−2, −4)`,
      `**Answer:** The platform moves along the straight line y = x − 2 (slope 1, y-intercept −2, x-intercept 2), with a single missing point, a hole, at (−2, −4) where the teleport gate is. There are no vertical or horizontal asymptotes, so the platform never makes an infinite jump. Any function of the form`,
      `= f(x) = #f{(x + 2) g(x)}{x + 2},   where g(x) is a polynomial,`,
      `would also work (with the path following g(x)).`
    ],
    challengeSource: "p. 262, #3 c)",
    challenge: [
      `Write an equation for a rational function with the properties as given.`,
      `c) a hole at x = −2 and a vertical asymptote at x = 1`
    ]
  },
  {
    unit: "unit1",
    term: "Rational Expression",
    page: "p. 609 (Glossary)",
    definition: [
      `A quotient of polynomials; for example,`,
      `= #f{2x − 1}{3x}, x ≠ 0`
    ],
    problemSource: "p. 287, #11",
    problem: [
      `Tayla purchased a large box of comic books for $300. She gave 15 of the comic books to her brother and then sold the rest on an Internet website for $330, making a profit of $1.50 on each one. How many comic books were in the box? What was the original price of each comic book?`
    ],
    solution: [
      `**Step 1.** Let n be the number of comic books in the box (n > 15).`,
      `**Step 2.** Write each price per book as a rational expression. She sold n − 15 books.`,
      `= original price per book = #f{300}{n}          selling price per book = #f{330}{n − 15}`,
      `**Step 3.** Profit per book is selling price minus original price:`,
      `= #f{330}{n − 15} − #f{300}{n} = 1.5,     n ≠ 0, n ≠ 15`,
      `**Step 4.** Multiply every term by the LCD, n(n − 15), and simplify:`,
      `= 330n − 300(n − 15) = 1.5n(n − 15)`,
      `= 330n − 300n + 4500 = 1.5n² − 22.5n`,
      `= 0 = 1.5n² − 52.5n − 4500`,
      `= 0 = n² − 35n − 3000     (divide by 1.5)`,
      `= 0 = (n − 75)(n + 40)`,
      `**Step 5.** So n = 75 or n = −40. Reject −40, since the number of books cannot be negative.`,
      `**Step 6.** Original price:`,
      `= #f{300}{75} = 4.00`,
      `**Step 7.** Check: she sold 75 − 15 = 60 books.`,
      `= #f{330}{60} = 5.50,     5.50 − 4.00 = 1.50 ✓`,
      `**Answer:** There were 75 comic books, and each originally cost $4.00.`
    ],
    challengeSource: "Chapter Self-Test, p. 310, #4",
    challenge: [
      `A company purchases x kilograms of steel for $2249.52. The company processes the steel and turns it into parts that can be used in other factories. After this process, the total mass of the steel has dropped by 25 kg (due to trimmings, scrap, and so on), but the value of the steel has increased to $10 838.52. The company has made a profit of $2/kg. What was the original mass of the steel? What is the original cost per kilogram?`
    ]
  },
  {
    unit: "unit1",
    term: "Restrictions",
    page: "p. 610 (Glossary)",
    definition: [
      `The values of the variable(s) in a function or expression that cause the function or expression to be undefined; the zeros of the denominator, or the numbers that are not in the domain of the function`
    ],
    problemSource: "p. 286, #9",
    problem: [
      `The Greek mathematician Pythagoras is credited with the discovery of the Golden Rectangle. This is considered to be the rectangle with the dimensions that are the most visually appealing. In a Golden Rectangle, the length and width are related by the proportion`,
      `= #f{l}{w} = #f{w}{l − w}`,
      `A billboard with a length of 15 m is going to be built. What must its width be to form a Golden Rectangle?`
    ],
    solution: [
      `**Step 1.** Substitute l = 15:`,
      `= #f{15}{w} = #f{w}{15 − w}`,
      `**Step 2.** Restrictions: the denominators cannot be zero, so w ≠ 0 and w ≠ 15. In this context the width must also be positive and shorter than the length, so 0 < w < 15.`,
      `**Step 3.** Multiply both sides by w(15 − w) and rearrange:`,
      `= 15(15 − w) = w²`,
      `= 225 − 15w = w²`,
      `= 0 = w² + 15w − 225`,
      `**Step 4.** Use the quadratic formula:`,
      `= w = #f{−15 ± #r{15² − 4(1)(−225)}}{2(1)} = #f{−15 ± #r{1125}}{2}`,
      `= w ≈ #f{−15 + 33.54}{2} ≈ 9.27     or     w ≈ #f{−15 − 33.54}{2} ≈ −24.27`,
      `**Step 5.** Reject −24.27 because it breaks the restriction 0 < w < 15.`,
      `**Step 6.** Check:`,
      `= #f{15}{9.27} ≈ 1.618          #f{9.27}{15 − 9.27} = #f{9.27}{5.73} ≈ 1.618 ✓`,
      `**Answer:** The billboard must be about 9.27 m wide.`
    ],
    challengeSource: "p. 287, #15",
    challenge: [
      `Solve the following equation correct to two decimal places.`,
      `= #f{x² − 6x + 5}{x² − 2x − 3} = #f{2 − 3x}{x² + 3x + 3}`
    ]
  },
  {
    unit: "unit1",
    term: "Lowest Common Denominator",
    page: "p. 608 (Glossary)",
    definition: [
      `The smallest multiple that is shared by two or more denominators`
    ],
    problemSource: "p. 286, #10",
    problem: [
      `The Turtledove Chocolate factory has two chocolate machines. Machine A takes s minutes to fill a case with chocolates, and machine B takes s + 10 minutes to fill a case. Working together, the two machines take 15 min to fill a case. Approximately how long does each machine take to fill a case?`
    ],
    solution: [
      `**Step 1.** In 1 minute, machine A fills 1/s of a case, machine B fills 1/(s + 10) of a case, and together they fill 1/15 of a case:`,
      `= #f{1}{s} + #f{1}{s + 10} = #f{1}{15},     s ≠ 0, s ≠ −10, s > 0`,
      `**Step 2.** The lowest common denominator is 15s(s + 10). Multiply every term by it and simplify:`,
      `= 15(s + 10) + 15s = s(s + 10)`,
      `= 30s + 150 = s² + 10s`,
      `= 0 = s² − 20s − 150`,
      `**Step 3.** Use the quadratic formula:`,
      `= s = #f{20 ± #r{(−20)² − 4(1)(−150)}}{2} = #f{20 ± #r{1000}}{2}`,
      `= s ≈ #f{20 + 31.62}{2} ≈ 25.81     or     s ≈ #f{20 − 31.62}{2} ≈ −5.81`,
      `**Step 4.** Reject the negative time, so s ≈ 25.81 and s + 10 ≈ 35.81.`,
      `**Step 5.** Check:`,
      `= #f{1}{25.81} + #f{1}{35.81} ≈ 0.0387 + 0.0279 = 0.0667 ≈ #f{1}{15} ✓`,
      `**Answer:** Machine A takes about 25.8 min and machine B takes about 35.8 min to fill a case.`
    ],
    challengeSource: "p. 287, #13",
    challenge: [
      `Three employees work at a shipping warehouse. Tom can fill an order in s minutes. Paco can fill an order in s − 2 minutes. Carl can fill an order in s + 1 minutes. When Tom and Paco work together, they take about 1 minute and 20 seconds to fill an order. When Paco and Carl work together, they take about 1 minute and 30 seconds to fill an order.`,
      `a) How long does each person take to fill an order?`,
      `b) How long would all three of them, working together, take to fill an order?`
    ]
  },
  {
    unit: "unit1",
    term: "Rational Inequality",
    page: "p. 288 (Lesson 5.5, margin definition)",
    definition: [
      `a statement that one rational expression is less than or greater than another rational expression (e.g.,`,
      `= #f{2x}{x + 3} > #f{x − 1}{5x}`,
      `)`
    ],
    problemSource: "p. 297, #9",
    problem: [
      `The equation`,
      `= f(t) = #f{5t}{t² + 3t + 2}`,
      `models the bacteria count, in thousands, for a sample of tap water that is left to sit over time, t, in days. The equation`,
      `= g(t) = #f{15t}{t² + 9}`,
      `models the bacteria count, in thousands, for a sample of pond water that is also left to sit over several days. In both models, t > 0. Will the bacteria count for the tap water sample ever exceed the bacteria count for the pond water? Justify your answer.`
    ],
    solution: [
      `**Step 1.** The tap water count exceeds the pond water count when f(t) > g(t):`,
      `= #f{5t}{t² + 3t + 2} > #f{15t}{t² + 9}`,
      `**Step 2.** Move everything to one side and factor:`,
      `= #f{5t}{(t + 1)(t + 2)} − #f{15t}{t² + 9} > 0`,
      `**Step 3.** Combine over the common denominator (t + 1)(t + 2)(t² + 9):`,
      `= #f{5t(t² + 9) − 15t(t² + 3t + 2)}{(t + 1)(t + 2)(t² + 9)} > 0`,
      `**Step 4.** Simplify the numerator:`,
      `= 5t[t² + 9 − 3t² − 9t − 6] = 5t(−2t² − 9t + 3)`,
      `= #f{5t(−2t² − 9t + 3)}{(t + 1)(t + 2)(t² + 9)} > 0`,
      `**Step 5.** For t > 0, the factors 5t, (t + 1), (t + 2) and (t² + 9) are all positive. So the sign depends only on −2t² − 9t + 3, and we need`,
      `= −2t² − 9t + 3 > 0     ⟺     2t² + 9t − 3 < 0`,
      `**Step 6.** Find the zeros with the quadratic formula:`,
      `= t = #f{−9 ± #r{9² − 4(2)(−3)}}{2(2)} = #f{−9 ± #r{105}}{4}   ⟹   t ≈ 0.31 or t ≈ −4.81`,
      `**Step 7.** The parabola opens up, so 2t² + 9t − 3 < 0 between its zeros. With t > 0, this means 0 < t < 0.31.`,
      `**Step 8.** Check: at t = 0.1, f = 0.2165 and g = 0.1665 (tap is higher). At t = 1, f = 0.8333 and g = 1.5 (pond is higher).`,
      `**Answer:** Yes. The tap water count is higher than the pond water count for about the first 0.31 days (about 7.5 h). After that the pond water count is always higher.`
    ],
    challengeSource: "p. 297, #13",
    challenge: [
      `Solve`,
      `= | #f{x}{x − 4} | ≥ 1`
    ]
  },
  {
    unit: "unit1",
    term: "Average Rate of Change",
    page: "p. 606 (Glossary)",
    definition: [
      `In a relation, the change in the quantity represented by the dependent variable (Δy) divided by the corresponding change in the quantity represented by the independent variable (Δx); for a function y = f(x), the average rate of change in the interval x₁ ≤ x ≤ x₂ is`,
      `= #f{Δy}{Δx} = #f{f(x₂) − f(x₁)}{x₂ − x₁}`
    ],
    problemSource: "p. 305, #10 a)",
    problem: [
      `Suppose that the number of houses in a new subdivision after t months of development is modelled by`,
      `= N(t) = #f{100t³}{100 + t³}`,
      `where N is the number of houses and 0 ≤ t ≤ 12.`,
      `a) Calculate the average rate of change in the number of houses built over the first 6 months.`
    ],
    solution: [
      `**Step 1.** The interval is 0 ≤ t ≤ 6.`,
      `**Step 2.** Evaluate the function at the endpoints:`,
      `= N(0) = #f{100(0)³}{100 + 0³} = 0          N(6) = #f{100(6)³}{100 + 6³} = #f{21 600}{316} ≈ 68.35`,
      `**Step 3.** Use the average rate of change formula:`,
      `= #f{ΔN}{Δt} = #f{N(6) − N(0)}{6 − 0} = #f{68.35 − 0}{6} ≈ 11.39`,
      `**Answer:** Over the first 6 months, houses were built at an average rate of about 11.4 houses per month. On the graph, this is the slope of the secant line through (0, 0) and (6, 68.35).`
    ],
    challengeSource: "Chapter Review, p. 309, #14",
    challenge: [
      `Given the function`,
      `= f(x) = #f{2x}{x − 4}`,
      `determine the coordinates of a point on f(x) where the slope of the tangent line equals the slope of the secant line that passes through A(5, 10) and B(8, 4).`
    ]
  },
  {
    unit: "unit1",
    term: "Instantaneous Rate of Change",
    page: "p. 608 (Glossary)",
    definition: [
      `The exact rate of change of a function y = f(x) at a specific value of the independent variable, x = a; estimated using average rates of change for small intervals of the independent variable that are very close to the value x = a`
    ],
    problemSource: "p. 304, #7",
    problem: [
      `When polluted water begins to flow into an unpolluted pond, the concentration of pollutant, c, in the pond at t minutes is modelled by`,
      `= c(t) = #f{27t}{10 000 + 3t}`,
      `where c is measured in kilograms per cubic metre. Determine the rate at which the concentration is changing after`,
      `a) 1 h`,
      `b) one week`
    ],
    solution: [
      `Time is in minutes, so 1 h = 60 min and 1 week = 7 × 24 × 60 = 10 080 min. Estimate each instantaneous rate using a very small interval, h = 0.01:`,
      `= instantaneous rate at t = a ≈ #f{c(a + h) − c(a)}{h}`,
      `**a)** At a = 60:`,
      `= c(60) = #f{27(60)}{10 000 + 3(60)} = #f{1620}{10 180} ≈ 0.159 135 6          c(60.01) ≈ 0.159 161 6`,
      `= rate ≈ #f{0.159 161 6 − 0.159 135 6}{0.01} ≈ 0.0026 (kg/m³)/min`,
      `**b)** At a = 10 080:`,
      `= c(10 080) = #f{27(10 080)}{10 000 + 3(10 080)} = #f{272 160}{40 240} ≈ 6.763 419 5`,
      `= c(10 080.01) ≈ 6.763 421 2`,
      `= rate ≈ #f{6.763 421 2 − 6.763 419 5}{0.01} ≈ 0.000 17 (kg/m³)/min`,
      `**Answer:** After 1 h, the concentration is rising by about 0.0026 kg/m³ per minute. After one week it is rising by only about 0.000 17 kg/m³ per minute, roughly 15 times slower. The concentration is levelling off toward its horizontal asymptote:`,
      `= c = #f{27}{3} = 9 kg/m³`
    ],
    challengeSource: "p. 305, #13",
    challenge: [
      `The graph of the rational function`,
      `= f(x) = #f{4x}{x² + 1}`,
      `has been given the name Newton's Serpentine. Determine the equations for the tangents at the points where x = −#r{3}, 0, and #r{3}.`
    ]
  },

  /* ===================== UNIT 2 – CHAPTER 7 ===================== */
  {
    unit: "unit2",
    term: "Compound Angle",
    page: "p. 394 (Lesson 7.2, margin definition)",
    definition: [
      `an angle that is created by adding or subtracting two or more angles`
    ],
    problemSource: "p. 400, #4 a) and e) (adapted)",
    problem: [
      `An architect is designing a modern roof. One roof panel rises from the top of the wall at an angle of 75°, and the support strut under the overhang makes an angle of 105° with the floor. The laser-cutting machine needs exact values, not decimals.`,
      `a) Determine the exact value of sin 75°.`,
      `b) Determine the exact value of cos 105°.`,
      `c) The roof panel is 4 m long. Use your answer to part a) to find the exact vertical height that the top of the panel reaches above the wall.`
    ],
    solution: [
      `**a)** Write 75° as a compound angle of special angles, 75° = 45° + 30°, and use sin (a + b) = sin a cos b + cos a sin b:`,
      `= sin 75° = sin (45° + 30°) = sin 45° cos 30° + cos 45° sin 30°`,
      `= = (#f{#r{2}}{2})(#f{#r{3}}{2}) + (#f{#r{2}}{2})(#f{1}{2}) = #f{#r{6}}{4} + #f{#r{2}}{4} = #f{#r{6} + #r{2}}{4} ≈ 0.9659`,
      `**b)** Write 105° = 60° + 45° and use cos (a + b) = cos a cos b − sin a sin b:`,
      `= cos 105° = cos (60° + 45°) = cos 60° cos 45° − sin 60° sin 45°`,
      `= = (#f{1}{2})(#f{#r{2}}{2}) − (#f{#r{3}}{2})(#f{#r{2}}{2}) = #f{#r{2} − #r{6}}{4} ≈ −0.2588`,
      `The answer is negative, as it should be, because 105° is in quadrant II.`,
      `**c)** The panel is the hypotenuse of a right triangle, and its height is the side opposite the 75° angle:`,
      `= height = 4 sin 75° = 4 · #f{#r{6} + #r{2}}{4} = #r{6} + #r{2} ≈ 3.86 m`,
      `**Answer:** sin 75° = (#r{6} + #r{2})/4, cos 105° = (#r{2} − #r{6})/4, and the top of the panel is exactly #r{6} + #r{2} m (about 3.86 m) above the wall.`
    ],
    challengeSource: "p. 401, #17",
    challenge: [
      `Determine cot (x + y) in terms of cot x and cot y.`
    ]
  },
  {
    unit: "unit2",
    term: "Compound Angle Formulas",
    page: "p. 399 (Lesson 7.2, In Summary)",
    definition: [
      `The trigonometric ratios of compound angles are related to the trigonometric ratios of their component angles by the following compound angle formulas.`,
      `**Addition Formulas**`,
      `= sin (a + b) = sin a cos b + cos a sin b`,
      `= cos (a + b) = cos a cos b − sin a sin b`,
      `= tan (a + b) = #f{tan a + tan b}{1 − tan a tan b}`,
      `**Subtraction Formulas**`,
      `= sin (a − b) = sin a cos b − cos a sin b`,
      `= cos (a − b) = cos a cos b + sin a sin b`,
      `= tan (a − b) = #f{tan a − tan b}{1 + tan a tan b}`
    ],
    problemSource: "p. 401, #10 (adapted)",
    problem: [
      `A construction crane has a two-part arm. The lower section is raised at an acute angle α above the horizontal, where`,
      `= sin α = #f{7}{25}`,
      `The upper section is tilted up by a further acute angle β relative to the lower section, where`,
      `= cos β = #f{5}{13}`,
      `So the upper section points at the compound angle α + β above the horizontal. Without using a calculator, determine the values of sin (α + β) and tan (α + β), the slope of the upper section.`
    ],
    solution: [
      `**Step 1.** Find the missing sides with the Pythagorean theorem. Both angles are acute (quadrant I), so all ratios are positive.`,
      `= α: adjacent = #r{25² − 7²} = #r{576} = 24   ⟹   cos α = #f{24}{25},  tan α = #f{7}{24}`,
      `= β: opposite = #r{13² − 5²} = #r{144} = 12   ⟹   sin β = #f{12}{13},  tan β = #f{12}{5}`,
      `**Step 2.** Use the sine addition formula:`,
      `= sin (α + β) = sin α cos β + cos α sin β = (#f{7}{25})(#f{5}{13}) + (#f{24}{25})(#f{12}{13}) = #f{35}{325} + #f{288}{325} = #f{323}{325}`,
      `**Step 3.** Use the tangent addition formula:`,
      `= tan (α + β) = #f{tan α + tan β}{1 − tan α tan β} = #f{#f{7}{24} + #f{12}{5}}{1 − (#f{7}{24})(#f{12}{5})} = #f{#f{323}{120}}{#f{36}{120}} = #f{323}{36}`,
      `**Step 4.** Check using cos (α + β):`,
      `= cos (α + β) = #f{24}{25} · #f{5}{13} − #f{7}{25} · #f{12}{13} = #f{36}{325},     #f{323 ÷ 325}{36 ÷ 325} = #f{323}{36} ✓`,
      `**Answer:**`,
      `= sin (α + β) = #f{323}{325}          tan (α + β) = #f{323}{36} ≈ 8.97`,
      `The upper section has a slope of about 8.97, so it rises almost 9 m for every 1 m across. It is very steep, close to vertical.`
    ],
    challengeSource: "Mid-Chapter Review, p. 411, #7",
    challenge: [
      `The expression a cos x + b sin x can be expressed in the form R cos (x − α), where`,
      `= R = #r{a² + b²},     cos α = #f{a}{R},     sin α = #f{b}{R}`,
      `Use this information to write an expression that is equivalent to`,
      `= #r{3} cos x − 3 sin x`
    ]
  },
  {
    unit: "unit2",
    term: "Double Angle Formulas",
    page: "p. 406 (Lesson 7.3, In Summary)",
    definition: [
      `The double angle formulas show how the trigonometric ratios for a double angle, 2θ, are related to the trigonometric ratios for the original angle, θ.`,
      `**Double Angle Formula for Sine**`,
      `= sin 2θ = 2 sin θ cos θ`,
      `**Double Angle Formulas for Cosine**`,
      `= cos 2θ = cos² θ − sin² θ        cos 2θ = 2 cos² θ − 1        cos 2θ = 1 − 2 sin² θ`,
      `**Double Angle Formula for Tangent**`,
      `= tan 2θ = #f{2 tan θ}{1 − tan² θ}`
    ],
    problemSource: "p. 407, #9 (adapted)",
    problem: [
      `Jim is installing a solar panel on the roof of a cabin. The panel is 2 m long and must be tilted at an angle of #f{π}{8} (22.5°) to the horizontal. His calculator battery is dead, but he knows that`,
      `= cos #f{π}{4} = #f{1}{#r{2}}`,
      `a) How can he use this fact to find the sine of #f{π}{8}? What is his answer?`,
      `b) Use the exact value to find how much higher the top edge of the panel is than its bottom edge.`
    ],
    solution: [
      `**a) Step 1.** π/4 is double π/8, so use the cosine double angle formula that only involves sine, with θ = π/8:`,
      `= cos 2θ = 1 − 2 sin² θ   ⟹   cos #f{π}{4} = 1 − 2 sin² #f{π}{8}`,
      `**Step 2.** Substitute and solve for sin² (π/8):`,
      `= #f{1}{#r{2}} = 1 − 2 sin² #f{π}{8}`,
      `= 2 sin² #f{π}{8} = 1 − #f{#r{2}}{2} = #f{2 − #r{2}}{2}`,
      `= sin² #f{π}{8} = #f{2 − #r{2}}{4}`,
      `**Step 3.** Take the square root. π/8 is in quadrant I, where sine is positive, so take the positive root:`,
      `= sin #f{π}{8} = #f{#r{2 − #r{2}}}{2} ≈ 0.3827`,
      `**b)** The panel is the hypotenuse, and the height difference is the side opposite the angle π/8:`,
      `= height = 2 sin #f{π}{8} = 2 · #f{#r{2 − #r{2}}}{2} = #r{2 − #r{2}} ≈ 0.765 m`,
      `**Answer:** sin (π/8) = #r{2 − #r{2}}/2, and the top edge of the panel is #r{2 − #r{2}} m, about 0.77 m (77 cm), higher than the bottom edge.`
    ],
    challengeSource: "p. 408, #12",
    challenge: [
      `Use the appropriate compound angle formula and double angle formula to develop a formula for`,
      `a) sin 3θ in terms of cos θ and sin θ`,
      `b) cos 3θ in terms of cos θ and sin θ`,
      `c) tan 3θ in terms of tan θ`
    ]
  },
  {
    unit: "unit2",
    term: "Identity",
    page: "p. 608 (Glossary)",
    definition: [
      `A mathematical statement that is true for all values of the given variables; any restrictions on the variables must be stated; for example, if an identity involves fractions, the denominator cannot be zero`
    ],
    problemSource: "p. 417, #9 b) (adapted)",
    problem: [
      `Two engineers are writing software for a robotic arm. To calculate a force factor for a joint angle x, Priya's program uses the expression tan² x − sin² x, while Ben's program uses sin² x tan² x.`,
      `a) Prove algebraically that the two programs always give the same result by proving the identity`,
      `= tan² x − sin² x = sin² x tan² x`,
      `b) State the restrictions on x. For which angles would both programs fail because the expressions are undefined?`
    ],
    solution: [
      `**a)** Work on the left side only, writing tan x = sin x/cos x, and show that it becomes the right side.`,
      `= LS = tan² x − sin² x = #f{sin² x}{cos² x} − sin² x     (quotient identity)`,
      `= = sin² x (#f{1}{cos² x} − 1)     (factor out sin² x)`,
      `= = sin² x (#f{1 − cos² x}{cos² x})     (common denominator)`,
      `= = sin² x (#f{sin² x}{cos² x})     (Pythagorean identity: 1 − cos² x = sin² x)`,
      `= = sin² x tan² x = RS`,
      `LS = RS, so the equation is an identity. Both programs always give the same result.`,
      `**b)** Both sides contain tan x = sin x/cos x, which is undefined when cos x = 0:`,
      `= cos x = 0   ⟹   x = #f{π}{2} + kπ,   k ∈ I     (90°, 270°, …)`,
      `**Answer:** The identity is true for all x, with the restriction x ≠ π/2 + kπ, k ∈ I. At those joint angles (90°, 270°, …), both programs would divide by zero and fail.`
    ],
    challengeSource: "p. 418, #17",
    challenge: [
      `Express 8 cos⁴ x in the form a cos 4x + b cos 2x + c. State the values of the constants a, b, and c.`
    ]
  },
  {
    unit: "unit2",
    term: "Trigonometric Identity",
    page: "p. 416 (Lesson 7.4, In Summary)",
    definition: [
      `A trigonometric identity states the equivalence of two trigonometric expressions. It is written as an equation that involves trigonometric ratios, and the solution set is all real numbers for which the expressions on both sides of the equation are defined. As a result, the equation has an infinite number of solutions.`
    ],
    problemSource: "p. 417, #8 (adapted)",
    problem: [
      `Two students are coding the slope of a ramp in a skateboarding video game, where x is the angle of the ramp. Aiden's code calculates the slope as (1 + tan x)/(1 + cot x), and Maya's code uses (1 − tan x)/(cot x − 1). Prove that`,
      `= #f{1 + tan x}{1 + cot x} = #f{1 − tan x}{cot x − 1}`,
      `so that both versions of the code always give the same slope.`
    ],
    solution: [
      `Simplify each side separately, writing tan x = sin x/cos x and cot x = cos x/sin x.`,
      `**Left side (Aiden's code):**`,
      `= LS = #f{1 + #f{sin x}{cos x}}{1 + #f{cos x}{sin x}} = #f{#f{cos x + sin x}{cos x}}{#f{sin x + cos x}{sin x}}     (common denominators)`,
      `= = #f{cos x + sin x}{cos x} × #f{sin x}{sin x + cos x}     (multiply by the reciprocal)`,
      `= = #f{sin x}{cos x} = tan x     (divide out sin x + cos x)`,
      `**Right side (Maya's code):**`,
      `= RS = #f{1 − #f{sin x}{cos x}}{#f{cos x}{sin x} − 1} = #f{#f{cos x − sin x}{cos x}}{#f{cos x − sin x}{sin x}}`,
      `= = #f{cos x − sin x}{cos x} × #f{sin x}{cos x − sin x} = #f{sin x}{cos x} = tan x`,
      `**Answer:** LS = RS = tan x, so the equation is an identity for all x where both sides are defined. Both students' code gives tan x, which is exactly the slope of a ramp at angle x (rise over run).`
    ],
    challengeSource: "p. 418, #11 g) and j)",
    challenge: [
      `Prove each identity.`,
      `= g)   #f{1 + tan x}{1 − tan x} = tan (x + #f{π}{4})`,
      `= j)   sec 2t = #f{csc t}{csc t − 2 sin t}`
    ]
  },
  {
    unit: "unit2",
    term: "Trigonometric Equation",
    page: "p. 438 (Chapter Review)",
    definition: [
      `A trigonometric equation is true for one, several, or many values of the variable it contains.`
    ],
    problemSource: "Chapter Self-Test, p. 441, #5",
    problem: [
      `The depth of the ocean at a swim buoy can be modelled by the function`,
      `= d(t) = 4 + 2 sin (#f{π}{6} t)`,
      `where d is the depth of water in metres and t is the time in hours, if 0 ≤ t ≤ 24. Consider a day when t = 0 represents midnight. Determine when the depth of water is 3 m.`
    ],
    solution: [
      `**Step 1.** Set d(t) = 3 and isolate the sine:`,
      `= 3 = 4 + 2 sin (#f{π}{6} t)   ⟹   −1 = 2 sin (#f{π}{6} t)   ⟹   sin (#f{π}{6} t) = −#f{1}{2}`,
      `**Step 2.** Let θ = (π/6)t. Since 0 ≤ t ≤ 24, θ covers two full cycles: 0 ≤ θ ≤ 4π.`,
      `**Step 3.** The related acute angle is π/6 (from the 30–60–90 special triangle). Sine is negative in quadrants III and IV:`,
      `= θ = π + #f{π}{6} = #f{7π}{6},     θ = 2π − #f{π}{6} = #f{11π}{6}`,
      `**Step 4.** Add the period 2π to get the second cycle:`,
      `= θ = #f{19π}{6},     θ = #f{23π}{6}`,
      `**Step 5.** Convert back to time:`,
      `= t = #f{6θ}{π}   ⟹   t = 7, 11, 19, 23`,
      `**Step 6.** Check t = 7:`,
      `= d(7) = 4 + 2 sin (#f{7π}{6}) = 4 + 2(−#f{1}{2}) = 3 ✓`,
      `**Answer:** The water is 3 m deep at 7:00 a.m., 11:00 a.m., 7:00 p.m., and 11:00 p.m.`
    ],
    challengeSource: "p. 437, #14",
    challenge: [
      `Solve the equation`,
      `= 6 sin² x = 17 cos x + 11`,
      `for x in the interval 0 ≤ x ≤ 2π.`
    ]
  },
  {
    unit: "unit2",
    term: "Counterexample",
    page: "p. 607 (Glossary)",
    definition: [
      `An example that shows a general statement to be false`
    ],
    problemSource: "p. 417, #1 and #5 b) (adapted)",
    problem: [
      `Jared is coding a pendulum simulation for a physics game. To save time, he wants to use sin x everywhere the code needs cos x. He claims that sin x = cos x is an identity, since`,
      `= sin #f{π}{4} = cos #f{π}{4} = #f{#r{2}}{2}`,
      `a) Use a counterexample to disprove his claim.`,
      `b) Jared's teammate wrote 1 − tan² x in a spreadsheet where the formula needs sec² x. Give a counterexample to show that 1 − tan² x = sec² x is not an identity.`
    ],
    solution: [
      `**a)** One value where both sides are equal does not prove an identity. An identity must be true for all values where both sides are defined. Try x = 0, when the pendulum hangs straight down:`,
      `= LS = sin 0 = 0          RS = cos 0 = 1          0 ≠ 1`,
      `So sin x = cos x is not an identity, and x = 0 is a counterexample. Jared's code would give wrong results.`,
      `**b)** Try x = π/4:`,
      `= LS = 1 − tan² #f{π}{4} = 1 − 1² = 0`,
      `= RS = sec² #f{π}{4} = (#f{1}{cos #f{π}{4}})² = (#r{2})² = 2`,
      `**Answer:** 0 ≠ 2, so 1 − tan² x = sec² x is not an identity, and x = π/4 is a counterexample. The correct Pythagorean identity is 1 + tan² x = sec² x, so the spreadsheet should use 1 + tan² x.`
    ],
    challengeSource: "p. 418, #15",
    challenge: [
      `Your friend wants to know whether the equation 2 sin x cos x = cos 2x is an identity. Explain how she can determine whether it is an identity. If it is an identity, explain how she can prove this. If it is not an identity, explain how she can change one side of the equation to make it an identity.`
    ]
  },
  {
    unit: "unit2",
    term: "Principal Angle",
    page: "p. 609 (Glossary)",
    definition: [
      `The counterclockwise angle between the initial arm and terminal arm of an angle in standard position; its value is between 0° and 360° (0 and 2π)`
    ],
    problemSource: "Getting Started (Applying What You Know: Going for a Run), p. 387 (adapted)",
    problem: [
      `Julie goes for a daily run in her local park. She parks her bike at point A and runs five times around the playing field, in a counterclockwise direction. The radius of the path that she runs is 200 m. This morning, she ran one-third of the way around the field, to point B, before realizing that she had left her heart-rate monitor on her bike. She ran in a straight line across the field, back to her bike, to get her monitor.`,
      `**How far did Julie run when she went across the field, back to her bike?**`,
      `A. Place Julie's circular path on a coordinate grid, centred at the origin O, with point A on the positive x-axis. Write the coordinates of point A.`,
      `B. Point B is one-third of the way around the circle from point A. What is the radian measure of ∠AOB? Write the coordinates (r cos θ, r sin θ) of point B in terms of this angle.`,
      `C. Use the distance formula, d = #r{(x₂ − x₁)² + (y₂ − y₁)²}, to calculate the distance from A to B.`,
      `D. What kind of triangle is △AOB? What are the lengths of AO and BO?`,
      `E. Verify your answer in part C using the cosine law.`,
      `F. How far did Julie run when she went across the field, back to her bike, to get her heart-rate monitor?`
    ],
    solution: [
      `**A.** The circle is centred at the origin with radius 200 m. Point A is on the positive x-axis, so A = (200, 0).`,
      `**B.** Julie runs counterclockwise from A, so OA is the initial arm and OB is the terminal arm. One-third of a full turn gives the principal angle:`,
      `= ∠AOB = θ = #f{1}{3}(2π) = #f{2π}{3}   (120°)`,
      `The terminal arm is in quadrant II, with related acute angle π − 2π/3 = π/3. Using the 30–60–90 special triangle, cos (2π/3) = −1/2 and sin (2π/3) = #r{3}/2:`,
      `= B = (200 cos #f{2π}{3}, 200 sin #f{2π}{3}) = (200(−#f{1}{2}), 200(#f{#r{3}}{2})) = (−100, 100#r{3})`,
      `**C.** Use the distance formula from A(200, 0) to B(−100, 100#r{3}):`,
      `= d = #r{(−100 − 200)² + (100#r{3} − 0)²} = #r{90 000 + 30 000} = #r{120 000} = 200#r{3} ≈ 346.4 m`,
      `**D.** OA and OB are both radii, so AO = BO = 200 m. △AOB is an isosceles triangle with a 120° angle between the equal sides.`,
      `**E.** Cosine law with the 120° angle at O:`,
      `= AB² = 200² + 200² − 2(200)(200) cos #f{2π}{3} = 80 000 − 80 000(−#f{1}{2}) = 120 000`,
      `= AB = #r{120 000} = 200#r{3} ≈ 346.4 m ✓`,
      `**F. Answer:** Julie ran about 346 m (exactly 200#r{3} m) across the field back to her bike.`
    ],
    challengeSource: "p. 437, #11",
    challenge: [
      `The quadratic trigonometric equation cot² x − b cot x + c = 0 has the solutions`,
      `= #f{π}{6},  #f{π}{4},  #f{7π}{6},  and  #f{5π}{4}`,
      `in the interval 0 ≤ x ≤ 2π. What are the values of b and c?`
    ]
  },
  {
    unit: "unit2",
    term: "Related Acute Angle",
    page: "p. 610 (Glossary)",
    definition: [
      `The acute angle between the terminal arm of an angle in standard position and the x-axis, when the terminal arm lies in quadrant II, III, or IV.`
    ],
    problemSource: "p. 428, #12",
    problem: [
      `The height, in metres, of a nail in a water wheel above the surface of the water, as a function of time, can be modelled by the function`,
      `= h(t) = −4 sin #f{π}{4}(t − 1) + 2.5`,
      `where t is the time in seconds. During what periods of time is the nail below the water in the first 24 s that the wheel is rotating?`
    ],
    solution: [
      `**Step 1.** The nail is below the water when h(t) < 0. Isolate the sine. Dividing by −4 reverses the inequality sign:`,
      `= −4 sin #f{π}{4}(t − 1) + 2.5 < 0   ⟹   −4 sin #f{π}{4}(t − 1) < −2.5   ⟹   sin #f{π}{4}(t − 1) > 0.625`,
      `**Step 2.** Let θ = (π/4)(t − 1). For 0 ≤ t ≤ 24, θ runs from −π/4 to 23π/4 (about 18.06). The period of h is 2π ÷ (π/4) = 8 s, so the pattern repeats every 8 s.`,
      `**Step 3.** Find the related acute angle with a calculator (radian mode):`,
      `= β = sin⁻¹ (0.625) ≈ 0.6751`,
      `**Step 4.** Sine is positive in quadrants I and II, so sin θ = 0.625 when`,
      `= θ = β ≈ 0.6751     and     θ = π − β ≈ 2.4665`,
      `sin θ > 0.625 between these two angles. Adding 2π for each full turn gives (0.6751, 2.4665), (6.9583, 8.7497) and (13.2415, 15.0329). The next interval starts at 19.52, which is past 18.06, so it is outside the first 24 s.`,
      `**Step 5.** Convert back to time using t = 4θ/π + 1:`,
      `= θ = 0.6751 ⟹ t ≈ 1.86,     θ = 2.4665 ⟹ t ≈ 4.14   (then add 8 s each turn)`,
      `**Step 6.** Check t = 3, which is inside the first interval:`,
      `= h(3) = −4 sin #f{π}{4}(2) + 2.5 = −4 sin #f{π}{2} + 2.5 = −4 + 2.5 = −1.5 < 0 ✓`,
      `**Answer:** In the first 24 s, the nail is below the water from about 1.86 s to 4.14 s, from 9.86 s to 12.14 s, and from 17.86 s to 20.14 s. That is about 2.3 s under water on each turn of the wheel.`
    ],
    challengeSource: "Chapter Self-Test, p. 441, #4",
    challenge: [
      `The quadratic trigonometric equation a cos² x + b cos x − 1 = 0 has the solutions`,
      `= #f{π}{3},  π,  and  #f{5π}{3}`,
      `in the interval 0 ≤ x ≤ 2π. What are the values of a and b?`
    ]
  },
  {
    unit: "unit2",
    term: "Special Triangle",
    page: "p. 610 (Glossary)",
    definition: [
      `A right triangle whose angles measure 45°, 45°, and 90°`,
      `= (#f{π}{4}, #f{π}{4}, and #f{π}{2})`,
      `or 30°, 60°, and 90°`,
      `= (#f{π}{6}, #f{π}{3}, and #f{π}{2});`,
      `used to determine the exact values of trigonometric ratios that include these as principal or related angles`
    ],
    problemSource: "Lesson 7.6, p. 429 and p. 431 (Reflecting, question C)",
    problem: [
      `A polarizing material is used in camera lens filters, LCD televisions, and sunglasses to reduce glare. In these examples, two polarizers are used to reduce the intensity of the light that enters your eyes.`,
      `The amount of the reduction in light intensity, I, depends on θ, the acute angle formed between the axis of polarizer A and the axis of polarizer B. Malus's law states that`,
      `= I = I₀ cos² θ,`,
      `where I₀ is the intensity of the initial beam of light and I is the intensity of the light emerging from the polarizing material.`,
      `**C.** How would the equation change if the intensity of light in an LCD television was reduced by 25%? What angle would be needed between the axis of polarizer A and the axis of polarizer B for this situation?`
    ],
    solution: [
      `**Step 1.** If the light intensity is reduced by 25%, then 75% of it gets through, so I = 0.75 I₀. The equation becomes`,
      `= 0.75 I₀ = I₀ cos² θ`,
      `**Step 2.** Divide both sides by I₀:`,
      `= cos² θ = 0.75 = #f{3}{4}`,
      `**Step 3.** Take the square root. θ is an acute angle, so cos θ is positive:`,
      `= cos θ = #r{#f{3}{4}} = #f{#r{3}}{2}`,
      `**Step 4.** Use the 30–60–90 special triangle (sides 1, #r{3}, 2). The cosine of 30° is adjacent over hypotenuse:`,
      `= cos 30° = #f{#r{3}}{2}   ⟹   θ = 30°  (#f{π}{6})`,
      `**Step 5.** Check:`,
      `= I = I₀ cos² 30° = I₀ (#f{#r{3}}{2})² = #f{3}{4} I₀ = 0.75 I₀ ✓`,
      `**Answer:** The equation becomes 0.75 I₀ = I₀ cos² θ, which simplifies to cos² θ = 0.75. The axis of polarizer B must be at exactly 30° (π/6) to the axis of polarizer A. The special triangle gives the exact angle with no calculator needed.`
    ],
    challengeSource: "p. 428, #13",
    challenge: [
      `Solve`,
      `= sin (x + #f{π}{4}) = #r{2} cos x   for 0 ≤ x ≤ 2π`
    ]
  },
  {
    unit: "unit2",
    term: "Period",
    page: "p. 609 (Glossary)",
    definition: [
      `The change in the independent variable (typically x) that corresponds to one cycle of a sinusoidal function; the cycle of a periodic function is the part of the graph that repeats`
    ],
    problemSource: "p. 428, #11",
    problem: [
      `A city's daily high temperature, in degrees Celsius, can be modelled by the function`,
      `= t(d) = −28 cos #f{2π}{365} d + 10`,
      `where d is the day of the year and 1 = January 1. On days when the temperature is approximately 32 °C or above, the air conditioners at city hall are turned on. During what days of the year are the air conditioners running at city hall?`
    ],
    solution: [
      `**Step 1.** Find the period. It is exactly one cycle per year, so we only need to find one interval of days:`,
      `= period = 2π ÷ #f{2π}{365} = 365 days`,
      `**Step 2.** Set up the inequality. Dividing by −28 reverses the inequality sign:`,
      `= −28 cos #f{2π}{365} d + 10 ≥ 32   ⟹   −28 cos #f{2π}{365} d ≥ 22   ⟹   cos #f{2π}{365} d ≤ −#f{22}{28} ≈ −0.7857`,
      `**Step 3.** Let θ = (2π/365)d and first solve cos θ = −0.7857. Find the related angle, then use quadrants II and III, where cosine is negative:`,
      `= β = cos⁻¹ (0.7857) ≈ 0.6669`,
      `= θ = π − 0.6669 ≈ 2.4747          θ = π + 0.6669 ≈ 3.8085`,
      `**Step 4.** cos θ ≤ −0.7857 between these two angles, so 2.4747 ≤ θ ≤ 3.8085. Convert to days:`,
      `= d = #f{365θ}{2π}   ⟹   d ≈ #f{365(2.4747)}{2π} ≈ 143.8   and   d ≈ #f{365(3.8085)}{2π} ≈ 221.2`,
      `**Step 5.** Check day 182 (mid-summer):`,
      `= t(182) = −28 cos #f{2π(182)}{365} + 10 ≈ −28(−1) + 10 = 38 °C ≥ 32 °C ✓`,
      `**Answer:** The air conditioners run from about day 144 to day 221, which is about May 24 to August 9 in a non-leap year.`
    ],
    challengeSource: "p. 428, #15",
    challenge: [
      `Explain why the value of the function`,
      `= f(x) = 25 sin #f{π}{50}(x + 20) − 55`,
      `at x = 3 is the same as the value of the function at x = 7.`
    ]
  },
  {
    unit: "unit2",
    term: "Argument",
    page: "p. 606 (Glossary)",
    definition: [
      `The expression on which a function operates; for example, in sin (x + π), sin is the function and x + π is the argument`
    ],
    problemSource: "p. 437, #13",
    problem: [
      `Natasha is a marathon runner, and she likes to train on a 2π km stretch of rolling hills. The height, in kilometres, of the hills above sea level, relative to her home, can be modelled by the function`,
      `= h(d) = 4 cos² d − 1`,
      `where d is the distance travelled in kilometres. At what intervals in the stretch of rolling hills is the height above sea level, relative to Natasha's home, less than zero?`
    ],
    solution: [
      `**Step 1.** We need h(d) < 0 for 0 ≤ d ≤ 2π. The function has a squared cosine. Rewrite it with the double angle formula cos 2d = 2 cos² d − 1, which changes the **argument** from d to 2d:`,
      `= h(d) = 4 cos² d − 1 = 2(2 cos² d − 1) + 1 = 2 cos 2d + 1`,
      `**Step 2.** Set up the inequality with the new argument:`,
      `= 2 cos 2d + 1 < 0   ⟹   cos 2d < −#f{1}{2}`,
      `**Step 3.** Let u = 2d. Since 0 ≤ d ≤ 2π, the argument u runs from 0 to 4π (two full cycles).`,
      `**Step 4.** cos u = −1/2 has related acute angle π/3 (30–60–90 special triangle). Cosine is negative in quadrants II and III:`,
      `= u = #f{2π}{3}, #f{4π}{3}   and, one cycle later,   u = #f{8π}{3}, #f{10π}{3}`,
      `cos u < −1/2 between each pair: 2π/3 < u < 4π/3 and 8π/3 < u < 10π/3.`,
      `**Step 5.** Divide by 2 to return to d:`,
      `= #f{π}{3} < d < #f{2π}{3}     or     #f{4π}{3} < d < #f{5π}{3}`,
      `**Step 6.** Check d = π/2, which is in the first interval:`,
      `= h(#f{π}{2}) = 4 cos² #f{π}{2} − 1 = 4(0) − 1 = −1 < 0 ✓`,
      `**Answer:** The hills are below the height of Natasha's home when π/3 < d < 2π/3 (about 1.05 km to 2.09 km) and when 4π/3 < d < 5π/3 (about 4.19 km to 5.24 km).`
    ],
    challengeSource: "p. 437, #18",
    challenge: [
      `Solve the equation`,
      `= 2 cos 3x + cos 2x + 1 = 0`
    ]
  }
];

/* ---------------------------------------------------------
   2. PAGE ELEMENTS AND STATE
   --------------------------------------------------------- */

const canvas = document.getElementById("glossaryCanvas");
const ctx = canvas.getContext("2d");
const termSelect = document.getElementById("termSelect");

const FONT = '"Segoe UI", Roboto, Helvetica, Arial, sans-serif';
// Canvas colours for each theme (matches the CSS theme colours).
const THEMES = {
  light: {
    bg: "#ffffff",
    navy: "#3b4fd8",
    text: "#1a2140",
    muted: "#646e90",
    rule: "#e1e5f1",
    accent: "#0f9d7a",
    warn: "#b4531f"
  },
  dark: {
    bg: "#161b2e",
    navy: "#9aa7ff",
    text: "#e8ebf7",
    muted: "#9aa3c5",
    rule: "#2c3456",
    accent: "#4fd8b0",
    warn: "#f2a86e"
  }
};
let COLORS = THEMES.light;
let PAD = 34;            // inner padding of the canvas (smaller on phones)
const BODY_SIZE = 17;    // body text size in px
const MIN_HEIGHT = 800;  // smallest canvas height

let currentView = "welcome"; // which button was pressed last

/* ---------------------------------------------------------
   3. MATH TEXT ENGINE (fractions, roots, bold, wrapping)
   --------------------------------------------------------- */

// Turn a marked-up string into a list of tokens.
function parseMath(str) {
  let i = 0;
  function parseSeq(insideBraces) {
    const out = [];
    let buf = "";
    let bold = false;
    const flush = () => {
      if (buf) {
        out.push({ type: "text", text: buf, bold });
        buf = "";
      }
    };
    while (i < str.length) {
      if (insideBraces && str[i] === "}") {
        flush();
        i++;
        return out;
      }
      if (str.startsWith("**", i)) {
        flush();
        bold = !bold;
        i += 2;
        continue;
      }
      if (str.startsWith("#f{", i)) {
        flush();
        i += 3;
        const num = parseSeq(true);
        if (str[i] === "{") i++;
        const den = parseSeq(true);
        out.push({ type: "frac", num, den });
        continue;
      }
      if (str.startsWith("#r{", i)) {
        flush();
        i += 3;
        out.push({ type: "root", inner: parseSeq(true) });
        continue;
      }
      buf += str[i];
      i++;
    }
    flush();
    return out;
  }
  return parseSeq(false);
}

function fontString(size, bold, italic) {
  return `${italic ? "italic " : ""}${bold ? "700 " : ""}${size}px ${FONT}`;
}

// Measure one token: width (w), height above baseline (a), depth below (d).
function measureToken(tok, size, style) {
  if (tok.type === "text") {
    ctx.font = fontString(size, tok.bold || style.bold, style.italic);
    return { w: ctx.measureText(tok.text).width, a: size * 0.78, d: size * 0.24 };
  }
  if (tok.type === "frac") {
    const s = Math.max(12, size * 0.84);
    const n = measureSeq(tok.num, s, style);
    const dn = measureSeq(tok.den, s, style);
    const axis = size * 0.32;
    const gap = 3;
    return {
      w: Math.max(n.w, dn.w) + 10,
      a: axis + gap + n.d + n.a,
      d: -axis + gap + dn.a + dn.d,
      n, dn, s, axis, gap
    };
  }
  if (tok.type === "root") {
    const m = measureSeq(tok.inner, size, style);
    const rw = size * 0.62;
    return { w: rw + m.w + 4, a: m.a + 5, d: Math.max(m.d, size * 0.24) + 1, m, rw };
  }
  return { w: 0, a: 0, d: 0 };
}

function measureSeq(seq, size, style) {
  let w = 0;
  let a = size * 0.78;
  let d = size * 0.24;
  for (const tok of seq) {
    const m = measureToken(tok, size, style);
    w += m.w;
    a = Math.max(a, m.a);
    d = Math.max(d, m.d);
  }
  return { w, a, d };
}

// Draw one token with its left edge at x and baseline at y. Returns its width.
function drawToken(tok, x, y, size, style) {
  const m = measureToken(tok, size, style);
  ctx.fillStyle = style.color;
  ctx.strokeStyle = style.color;
  if (tok.type === "text") {
    ctx.font = fontString(size, tok.bold || style.bold, style.italic);
    ctx.fillText(tok.text, x, y);
  } else if (tok.type === "frac") {
    const barY = y - m.axis;
    const centre = x + m.w / 2;
    drawSeq(tok.num, centre - m.n.w / 2, barY - m.gap - m.n.d, m.s, style);
    drawSeq(tok.den, centre - m.dn.w / 2, barY + m.gap + m.dn.a, m.s, style);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x + 3, barY);
    ctx.lineTo(x + m.w - 3, barY);
    ctx.stroke();
  } else if (tok.type === "root") {
    const top = y - m.a + 1;
    const bottom = y + m.d - 1;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x + 1, y - size * 0.28);
    ctx.lineTo(x + m.rw * 0.3, y - size * 0.36);
    ctx.lineTo(x + m.rw * 0.58, bottom);
    ctx.lineTo(x + m.rw, top);
    ctx.lineTo(x + m.w, top);
    ctx.stroke();
    drawSeq(tok.inner, x + m.rw + 2, y, size, style);
  }
  return m.w;
}

function drawSeq(seq, x, y, size, style) {
  for (const tok of seq) x += drawToken(tok, x, y, size, style);
}

// Split tokens into unbreakable "words" separated by spaces.
function toWords(tokens) {
  const words = [];
  let current = [];
  for (const tok of tokens) {
    if (tok.type !== "text") {
      current.push(tok);
      continue;
    }
    const pieces = tok.text.split(/(\s+)/);
    for (const piece of pieces) {
      if (piece === "") continue;
      if (/^\s+$/.test(piece)) {
        if (current.length) words.push({ tokens: current });
        current = [];
        words.push({ space: true, tokens: [{ type: "text", text: piece, bold: tok.bold }] });
      } else {
        current.push({ type: "text", text: piece, bold: tok.bold });
      }
    }
  }
  if (current.length) words.push({ tokens: current });
  return words;
}

// Break a marked-up string into lines that fit maxWidth.
function layoutText(str, size, style, maxWidth) {
  const words = toWords(parseMath(str));
  const lines = [];
  let line = { items: [], w: 0, a: size * 0.78, d: size * 0.24 };
  const pushLine = () => {
    while (line.items.length && line.items[line.items.length - 1].space) {
      const last = line.items.pop();
      line.w -= last.m.w;
    }
    lines.push(line);
    line = { items: [], w: 0, a: size * 0.78, d: size * 0.24 };
  };
  for (const word of words) {
    const m = measureSeq(word.tokens, size, style);
    if (word.space && line.items.length === 0) continue;
    if (!word.space && line.w + m.w > maxWidth && line.items.length) pushLine();
    line.items.push({ tokens: word.tokens, m, space: !!word.space });
    line.w += m.w;
    line.a = Math.max(line.a, m.a);
    line.d = Math.max(line.d, m.d);
  }
  if (line.items.length) pushLine();
  return lines;
}

/* ---------------------------------------------------------
   4. CANVAS DRAWING HELPERS
   --------------------------------------------------------- */

// Each block: { kind: "p" | "eq" | "label" | "note", text }
function toBlocks(lines) {
  return lines.map((s) =>
    s.startsWith("= ") ? { kind: "eq", text: s.slice(2) } : { kind: "p", text: s }
  );
}

function blockStyle(kind) {
  if (kind === "eq") return { size: BODY_SIZE + 1, color: COLORS.text, bold: false, italic: false, before: 4, after: 10, center: true };
  if (kind === "label") return { size: 14, color: COLORS.accent, bold: true, italic: false, before: 4, after: 8, center: false };
  if (kind === "note") return { size: 15, color: COLORS.warn, bold: false, italic: true, before: 8, after: 6, center: false };
  return { size: BODY_SIZE, color: COLORS.text, bold: false, italic: false, before: 2, after: 10, center: false };
}

// Set up the canvas size (sharp on high-resolution screens).
function sizeCanvas(cssHeight) {
  const cssWidth = canvas.parentElement.clientWidth || 900;
  const ratio = window.devicePixelRatio || 1;
  canvas.style.height = cssHeight + "px";
  canvas.width = Math.round(cssWidth * ratio);
  canvas.height = Math.round(cssHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return cssWidth;
}

// Draw one line of text, shrinking it (and if needed shortening it with "…") so it fits.
function fillFitted(text, x, y, size, bold, italic, maxWidth) {
  let s = size;
  ctx.font = fontString(s, bold, italic);
  while (ctx.measureText(text).width > maxWidth && s > 10) {
    s -= 1;
    ctx.font = fontString(s, bold, italic);
  }
  let shown = text;
  while (ctx.measureText(shown).width > maxWidth && shown.length > 1) {
    shown = shown.slice(0, -2) + "…";
  }
  ctx.fillText(shown, x, y);
}

// Draw a full "card": header + term name + content blocks.
function renderCard(card) {
  const cssWidth = canvas.parentElement.clientWidth || 900;
  PAD = cssWidth < 520 ? 20 : 34;
  const maxW = cssWidth - PAD * 2;

  // First pass: lay out everything to find the total height.
  const laidOut = card.blocks.map((block) => {
    const st = blockStyle(block.kind);
    return { st, lines: layoutText(block.text, st.size, st, maxW) };
  });
  let contentHeight = 0;
  for (const b of laidOut) {
    contentHeight += b.st.before + b.st.after;
    for (const ln of b.lines) contentHeight += ln.a + ln.d + 6;
  }
  const headerHeight = 124;
  const footerHeight = card.footer ? 46 : 16;
  const totalHeight = Math.max(MIN_HEIGHT, Math.ceil(headerHeight + contentHeight + footerHeight + PAD));

  // Second pass: draw.
  sizeCanvas(totalHeight);
  ctx.clearRect(0, 0, cssWidth, totalHeight);
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, cssWidth, totalHeight);
  ctx.textBaseline = "alphabetic";

  // Header
  ctx.fillStyle = COLORS.muted;
  fillFitted(card.kicker.toUpperCase(), PAD, PAD + 4, 12, true, false, maxW);

  ctx.fillStyle = COLORS.navy;
  fillFitted(card.title.toUpperCase(), PAD, PAD + 28, 16, true, false, maxW);

  ctx.strokeStyle = COLORS.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, PAD + 40);
  ctx.lineTo(cssWidth - PAD, PAD + 40);
  ctx.stroke();

  ctx.fillStyle = COLORS.text;
  fillFitted(card.heading, PAD, PAD + 76, 26, true, false, maxW);

  // Content
  let y = headerHeight + 6;
  for (const b of laidOut) {
    y += b.st.before;
    for (const ln of b.lines) {
      y += ln.a;
      let x = b.st.center ? PAD + (maxW - ln.w) / 2 : PAD;
      for (const item of ln.items) {
        drawSeq(item.tokens, x, y, b.st.size, b.st);
        x += item.m.w;
      }
      y += ln.d + 6;
    }
    y += b.st.after;
  }

  // Footer
  if (card.footer) {
    ctx.strokeStyle = COLORS.rule;
    ctx.beginPath();
    ctx.moveTo(PAD, totalHeight - 44);
    ctx.lineTo(cssWidth - PAD, totalHeight - 44);
    ctx.stroke();
    ctx.fillStyle = COLORS.muted;
    fillFitted(card.footer, PAD, totalHeight - 20, 13, false, true, maxW);
  }
}

function selectedEntry() {
  if (termSelect.value === "") return null;
  return glossary[Number(termSelect.value)] || null;
}

// Keep every term-dependent control synchronized with the selection state.
function updateActionAvailability() {
  const hasSelection = selectedEntry() !== null;

  ["btnDefinition", "btnProblem", "btnSolution", "btnChallenge", "btnClear"].forEach((id) => {
    const button = document.getElementById(id);
    if (!button) return;

    button.disabled = !hasSelection;
    button.setAttribute("aria-disabled", String(!hasSelection));
  });
}

function highlightButton(id) {
  document.querySelectorAll(".buttons button").forEach((b) => b.classList.remove("active"));
  if (id) document.getElementById(id).classList.add("active");
}

/* ---------------------------------------------------------
   5. BUTTON FUNCTIONS (one function per button)
   --------------------------------------------------------- */

function showDefinition() {
  const entry = selectedEntry();
  if (!entry) return;
  currentView = "definition";
  highlightButton("btnDefinition");
  renderCard({
    kicker: units[entry.unit],
    title: "Mathematical Term – Definition",
    heading: entry.term,
    blocks: toBlocks(entry.definition),
    footer: `Textbook page: ${entry.page} · Nelson Advanced Functions 12 (exact textbook wording)`
  });
}

function showProblem() {
  const entry = selectedEntry();
  if (!entry) return;
  currentView = "problem";
  highlightButton("btnProblem");
  renderCard({
    kicker: units[entry.unit],
    title: "Problem",
    heading: entry.term,
    blocks: [{ kind: "label", text: `Source: Nelson Advanced Functions 12, ${entry.problemSource}` }].concat(toBlocks(entry.problem)),
    footer: `Reference: ${entry.problemSource}`
  });
}

function showSolution() {
  const entry = selectedEntry();
  if (!entry) return;
  currentView = "solution";
  highlightButton("btnSolution");
  renderCard({
    kicker: units[entry.unit],
    title: "Step-by-Step Solution",
    heading: entry.term,
    blocks: [{ kind: "label", text: `Solution to ${entry.problemSource}` }].concat(toBlocks(entry.solution)),
    footer: `Problem reference: ${entry.problemSource}`
  });
}

function showChallenge() {
  const entry = selectedEntry();
  if (!entry) return;
  currentView = "challenge";
  highlightButton("btnChallenge");
  renderCard({
    kicker: units[entry.unit],
    title: "Challenge Problem",
    heading: entry.term,
    blocks: [{ kind: "label", text: `Source: Nelson Advanced Functions 12, ${entry.challengeSource}` }]
      .concat(toBlocks(entry.challenge))
      .concat([{ kind: "note", text: "No solution is provided for the challenge problem. Try it yourself!" }]),
    footer: `Reference: ${entry.challengeSource}`
  });
}

function clearCanvas() {
  currentView = "welcome";
  highlightButton(null);
  showWelcome();
}

function showWelcome() {
  renderCard({
    kicker: "Grade 12 Advanced Functions (MHF4U)",
    title: "Interactive Mathematical Glossary",
    heading: "Choose a term to begin",
    blocks: [
      { kind: "p", text: "1. Pick a mathematical term from the dropdown menu above. You can type to search, or press / to jump straight to the search box." },
      { kind: "p", text: "2. Press **Show Definition** to see the exact textbook definition." },
      { kind: "p", text: "3. Press **Show the Problem** to see a related textbook problem." },
      { kind: "p", text: "4. Press **Solution** for a complete step-by-step solution." },
      { kind: "p", text: "5. Press **Challenge Problem** for a harder question (no solution given)." },
      { kind: "p", text: "6. Press **Clear** to clear the display." },
      { kind: "eq", text: "e.g.   f(x) = #f{p(x)}{q(x)}     and     sin 2θ = 2 sin θ cos θ" }
    ],
    footer: `${units.unit1}   |   ${units.unit2}`
  });
}

/* ---------------------------------------------------------
   6. SET UP THE DROPDOWN AND BUTTONS
   --------------------------------------------------------- */

function buildDropdown() {
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a term..";
  placeholder.disabled = true;
  placeholder.selected = true;
  termSelect.appendChild(placeholder);
  Object.keys(units).forEach((unitKey) => {
    const group = document.createElement("optgroup");
    group.label = units[unitKey];
    glossary.forEach((entry, index) => {
      if (entry.unit !== unitKey) return;
      const option = document.createElement("option");
      option.value = index;
      option.textContent = entry.term;
      group.appendChild(option);
    });
    termSelect.appendChild(group);
  });
}

function redrawCurrentView() {
  if (!selectedEntry()) {
    currentView = "welcome";
    showWelcome();
    return;
  }
  if (currentView === "definition") showDefinition();
  else if (currentView === "problem") showProblem();
  else if (currentView === "solution") showSolution();
  else if (currentView === "challenge") showChallenge();
  else showWelcome();
}

document.getElementById("btnDefinition").addEventListener("click", showDefinition);
document.getElementById("btnProblem").addEventListener("click", showProblem);
document.getElementById("btnSolution").addEventListener("click", showSolution);
document.getElementById("btnChallenge").addEventListener("click", showChallenge);
document.getElementById("btnClear").addEventListener("click", clearCanvas);

// When a new term is chosen in the real dropdown, show its definition right away.
termSelect.addEventListener("change", () => {
  updatePickerLabel();
  updateActionAvailability();
  showDefinition();
});

// Keep the drawing sharp and full-width if the window is resized.
window.addEventListener("resize", redrawCurrentView);

/* ---------------------------------------------------------
   7. SEARCHABLE DROPDOWN (live filtering, grouped by unit)
   --------------------------------------------------------- */

const unitShort = { unit1: "Unit 1 · Ch. 5", unit2: "Unit 2 · Ch. 7" };

const picker = document.getElementById("termPicker");
const pickerButton = document.getElementById("pickerButton");
const pickerPanel = document.getElementById("pickerPanel");
const pickerValue = document.getElementById("pickerValue");
const pickerUnit = document.getElementById("pickerUnit");
const termSearch = document.getElementById("termSearch");
const termList = document.getElementById("termList");
const termCount = document.getElementById("termCount");

let visibleOptions = []; // option <li> elements currently shown
let activeOption = -1;   // which one is highlighted for the keyboard

// Plain text of a marked-up string (used for searching definitions).
function plainText(str) {
  return str.replace(/#[fr]\{/g, " ").replace(/[{}*]/g, " ").replace(/\s+/g, " ");
}

// Does the text contain the search? "functions" also matches "function".
function matchesSearch(text, query) {
  const t = text.toLowerCase();
  if (t.includes(query)) return true;
  return query.length > 3 && query.endsWith("s") && t.includes(query.slice(0, -1));
}

// Put the matching part of a term name inside <mark> for highlighting.
function highlightName(name, query) {
  const fragment = document.createDocumentFragment();
  if (!query) {
    fragment.appendChild(document.createTextNode(name));
    return fragment;
  }
  let q = query;
  let start = name.toLowerCase().indexOf(q);
  if (start === -1 && q.length > 3 && q.endsWith("s")) {
    q = q.slice(0, -1);
    start = name.toLowerCase().indexOf(q);
  }
  if (start === -1) {
    fragment.appendChild(document.createTextNode(name));
    return fragment;
  }
  const mark = document.createElement("mark");
  mark.textContent = name.slice(start, start + q.length);
  fragment.appendChild(document.createTextNode(name.slice(0, start)));
  fragment.appendChild(mark);
  fragment.appendChild(document.createTextNode(name.slice(start + q.length)));
  return fragment;
}

// Rebuild the list for the current search, grouped under unit headings.
function renderTermList(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  termList.innerHTML = "";
  visibleOptions = [];
  let total = 0;

  Object.keys(units).forEach((unitKey) => {
    const matches = [];
    glossary.forEach((entry, index) => {
      if (entry.unit !== unitKey) return;
      const nameHit = !query || matchesSearch(entry.term, query);
      const definitionHit = !nameHit && matchesSearch(plainText(entry.definition.join(" ")), query);
      if (nameHit || definitionHit) matches.push({ entry, index, nameHit });
    });
    if (!matches.length) return;

    // Terms whose names match come before terms that only match in the definition.
    matches.sort((a, b) => Number(b.nameHit) - Number(a.nameHit));

    const header = document.createElement("li");
    header.className = "group-header";
    header.setAttribute("role", "presentation");
    header.innerHTML = `<span></span><span class="group-count"></span>`;
    header.children[0].textContent = units[unitKey];
    header.children[1].textContent = matches.length;
    termList.appendChild(header);

    matches.forEach(({ entry, index, nameHit }) => {
      const li = document.createElement("li");
      li.className = "option";
      li.id = `term-option-${index}`;
      li.dataset.index = index;
      li.setAttribute("role", "option");
      const isSelected = String(index) === termSelect.value;
      li.setAttribute("aria-selected", isSelected ? "true" : "false");

      const name = document.createElement("span");
      name.appendChild(highlightName(entry.term, query));
      li.appendChild(name);

      if (!nameHit) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = "in definition";
        li.appendChild(tag);
      } else if (isSelected) {
        const check = document.createElement("span");
        check.className = "check";
        check.textContent = "✓";
        li.appendChild(check);
      }

      li.addEventListener("mousedown", (event) => event.preventDefault()); // keep focus in search box
      li.addEventListener("click", () => chooseTerm(index));
      li.addEventListener("mousemove", () => setActiveOption(visibleOptions.indexOf(li), false));

      termList.appendChild(li);
      visibleOptions.push(li);
    });
    total += matches.length;
  });

  if (!total) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = `No terms match “${rawQuery.trim()}”`;
    termList.appendChild(empty);
  }

  termCount.textContent = `${total} of ${glossary.length}`;

  // Highlight the selected term if it is visible, otherwise the first result.
  const selectedPosition = visibleOptions.findIndex((li) => li.dataset.index === termSelect.value);
  setActiveOption(query ? 0 : Math.max(selectedPosition, 0), true);
}

function setActiveOption(position, scroll) {
  visibleOptions.forEach((li) => li.classList.remove("active"));
  activeOption = visibleOptions.length ? Math.min(Math.max(position, 0), visibleOptions.length - 1) : -1;
  if (activeOption === -1) {
    termSearch.removeAttribute("aria-activedescendant");
    return;
  }
  const li = visibleOptions[activeOption];
  li.classList.add("active");
  termSearch.setAttribute("aria-activedescendant", li.id);
  if (scroll) li.scrollIntoView({ block: "nearest" });
}

function openPicker() {
  if (!pickerPanel.hidden) return;
  pickerPanel.hidden = false;
  picker.classList.add("open");
  pickerButton.setAttribute("aria-expanded", "true");
  termSearch.value = "";
  renderTermList("");
  termSearch.focus();
}

function closePicker(returnFocus) {
  if (pickerPanel.hidden) return;
  pickerPanel.hidden = true;
  picker.classList.remove("open");
  pickerButton.setAttribute("aria-expanded", "false");
  if (returnFocus) pickerButton.focus();
}

// Choosing a term updates the real <select> dropdown, then shows the definition.
// Choosing a term updates the real <select> dropdown, then shows the definition.
function chooseTerm(index) {
  termSelect.value = String(index);
  updatePickerLabel();
  updateActionAvailability();
  closePicker(true);
  showDefinition();
}

function updatePickerLabel() {
  const entry = selectedEntry();
  pickerValue.textContent = entry ? entry.term : "Select a term..";
  pickerUnit.textContent = entry ? unitShort[entry.unit] : "";
}

pickerButton.addEventListener("click", () => {
  if (pickerPanel.hidden) openPicker();
  else closePicker(false);
});

pickerButton.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    openPicker();
  }
});

termSearch.addEventListener("input", () => renderTermList(termSearch.value));

termSearch.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setActiveOption(activeOption + 1, true);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    setActiveOption(activeOption - 1, true);
  } else if (event.key === "Enter") {
    event.preventDefault();
    if (activeOption !== -1) chooseTerm(Number(visibleOptions[activeOption].dataset.index));
  } else if (event.key === "Escape") {
    event.preventDefault();
    closePicker(true);
  } else if (event.key === "Tab") {
    closePicker(false);
  }
});

// Close the list when clicking anywhere else on the page.
document.addEventListener("mousedown", (event) => {
  if (!picker.contains(event.target)) closePicker(false);
});

// Press "/" anywhere (when not typing) to jump to the search box.
document.addEventListener("keydown", (event) => {
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);
  if (event.key === "/" && !typing) {
    event.preventDefault();
    openPicker();
  }
});

/* ---------------------------------------------------------
   8. DARK / LIGHT MODE TOGGLE
   --------------------------------------------------------- */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  COLORS = THEMES[theme];
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  redrawCurrentView(); // redraw the canvas in the new colours
}

function savedTheme() {
  try {
    return localStorage.getItem("glossary-theme");
  } catch (error) {
    return null;
  }
}

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("glossary-theme", next);
  } catch (error) {
    /* storage not available – the toggle still works for this visit */
  }
});

/* ---------------------------------------------------------
   9. START
   --------------------------------------------------------- */
buildDropdown();
updatePickerLabel();
updateActionAvailability();

// Ensure disabled controls are visibly and consistently unavailable.
if (!document.getElementById("glossary-disabled-button-styles")) {
  const style = document.createElement("style");

  style.id = "glossary-disabled-button-styles";

  style.textContent = `
    .buttons button:disabled,
    .buttons button[aria-disabled="true"] {
      opacity: 0.42;
      color: var(--muted, #777);
      background: var(--surface-muted, #e8e8e8);
      border-color: var(--rule, #d5d5d5);
      cursor: not-allowed;
      box-shadow: none;
      transform: none;
      pointer-events: none;
    }

    .buttons button:disabled:hover {
      filter: none;
      transform: none;
    }
  `;

  document.head.appendChild(style);
}

const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme() || (prefersDark ? "dark" : "light")); // also draws the welcome screen
