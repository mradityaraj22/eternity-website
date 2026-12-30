---
number: "002"
title: Shadows of Time
status: Published
question: Given an incomplete historical account of an eclipse, which real eclipse fits it best, and how certain can we be?
summary: A king gave away a village in the seventh century because of an eclipse of the Sun. Two real eclipses almost fit his record. I calculated all 504 from two centuries and worked out the odds. The best answer is 23 July 613, at 57%. That is a lead, not a proof.
code: https://github.com/mradityaraj22/shadows-of-time
paper: /papers/002-shadows-of-time.pdf
preprint: https://doi.org/10.5281/zenodo.25646183
---

## The whole story in one minute

About 1,400 years ago a king in south India gave away a village. The order was cut into copper plates, and the plates survived. They say **why** he gave it: because of an eclipse of the Sun. They also give a year and a month.

An eclipse is special. It is one of the few events of the past that can be **calculated**. The Sun, the Moon and the Earth move so regularly that a computer can run them backwards and say where the shadow fell.

So I ran them backwards. Two eclipses almost fit, and neither fits completely.

- **2 August 612.** The year is right. But it happened at night in India, so nobody there could see it.
- **23 July 613.** Almost the whole Sun was covered at the king's city, close to noon. But the year is one too late.

Somebody made a mistake 1,400 years ago, or the king honoured an eclipse nobody there saw. Which is more likely? I worked out the odds: **57% for 613, 23% for 612, and 16% that no eclipse fits the record at all.**

This page explains all of it from zero: what an eclipse is, how you calculate an old one, how the old Indian calendar works, and how you put a number on "how sure". At the end you should be able to explain the paper to someone else.

## Start here: what is an eclipse of the Sun?

The Moon goes around the Earth about once a month. Sometimes it passes exactly between the Sun and the Earth. Then it blocks the light, and its shadow falls on the ground. If you stand in that shadow, you see the Sun go dark. That is a **solar eclipse**.

![The Sun, the Moon and the Earth in a line. The dark shadow of the Moon narrows to a small spot on the Earth](figure:002-eclipse "A solar eclipse. Only people inside the small dark spot see the Sun fully covered. Around it is a much larger area where part of the Sun is covered.")

There is a lucky accident behind it. The Sun is about 400 times wider than the Moon, but also about 400 times farther away. So both look almost the same size in the sky, and the Moon can just cover the Sun.

### Why is there not an eclipse every month?

The Moon passes between us and the Sun once a month. That moment is called the **new moon**, and you cannot see the Moon then. But the Moon's path is tilted by about 5 degrees. Most months it passes a little above or below the Sun, and the shadow misses the Earth.

![Seen from the side: at most new moons the shadow passes above or below the Earth. At an eclipse it hits the Earth](figure:002-tilt "Why most new moons bring no eclipse.")

So an eclipse of the Sun can happen **only at a new moon**, but not at every one. Keep this in mind. The record says "new moon", so that part fits.

In the 201 years I looked at, there were **504 solar eclipses somewhere on Earth**. That is two or three a year.

### Why does one city see it and another not?

The dark spot is small. As the Moon moves and the Earth turns, the spot draws a narrow **path** across the ground. Inside the path the eclipse is **total**. On both sides of it, for thousands of kilometres, it is **partial**: the Sun looks bitten. Farther away there is nothing to see. And where it is night, the Sun is not in the sky at all.

Of the 504 eclipses, only about 65 could be seen from the king's city.

### How much was covered?

Astronomers use a number called the **magnitude**. It says how much of the Sun's *width* the Moon covers.

![Three Suns with 10%, 50% and 98% of the width covered](figure:002-cover "The magnitude is the covered part of the Sun's width. At the king's city in 613 it was 0.98.")

I counted an eclipse as "visible" if at least 10% of the width was covered while the Sun was up. Less than that is easy to miss.

The picture at the top of this page shows the Sun 98% covered, as I calculated it for the king's city on 23 July 613. It is a drawing, not a photo. The sky and its colours are artistic.

> An eclipse of the Sun happens only at a new moon, and only a small part of the Earth sees each one.

## How can anyone calculate an eclipse from 1,400 years ago?

The Sun, the Moon and the Earth obey gravity. If you know very exactly where they are today and how fast they move, you can calculate where they were long ago.

This has been done with great care. NASA's Jet Propulsion Laboratory (JPL) publishes a file called **DE441** with the positions of the Sun, the Moon and the planets over thousands of years. It is built from decades of measurements. I used this file. I did not have to invent any astronomy.

My program then does three steps.

**Step 1: find the shadow.** Draw a line from the centre of the Sun through the centre of the Moon and on towards the Earth. That is the middle of the shadow. Measure how close the line comes to the centre of the Earth, counted in Earth radii. The smallest distance is called **gamma**. If gamma is below about 1, the dark shadow hits the ground.

**Step 2: go to the city.** Work out how the Sun and the Moon looked from there: how large each one was, and how far apart their centres were. Then

<p class="formula">magnitude = (size of Sun + size of Moon − distance) ÷ (2 × size of Sun)</p>

Here "size" means the radius as seen in the sky. For the city in 613 the result is 0.98.

**Step 3: correct the clock.** This is the surprising one.

### The Earth is a bad clock

The Earth does not turn perfectly evenly. The tides slow it down, and other small changes push it both ways. Over centuries the small differences add up.

So if you run the Earth backwards like a perfect clock, the shadow lands at the wrong place on the ground. For the year 613 the correction is about **4,546 seconds, or 76 minutes**. It is called **ΔT**, said "delta T". Scientists worked it out from old records of eclipses in several countries.

It is not known exactly. I used an uncertainty of 117 seconds. The Earth turns by 1/240 of a degree in one second, so 117 seconds is about half a degree, or about 50 kilometres here. For the city in 613 that changes little: the covered part stays between 97% and 99%.

> I did not guess the eclipse. I calculated it, corrected for the uneven turning of the Earth, and carried the uncertainty along.

## The record: a king's gift, cut into copper

When a king gave away land in old India, the deed was often cut into copper plates. Paper and palm leaves rot. Copper stays.

My record is one of these. It is called the **Hyderabad copper-plate grant of Pulakeshin II**. He was a king of the Early Chalukya family and ruled from a city called Vatapi. Today it is **Badami**, in Karnataka. The plates were with a Jain teacher in Hyderabad when scholars learned of them. Nobody knows where they were first found.

J. F. Fleet published the text and a translation in 1877. The part about the date says that the gift was made

- when **534 years** of the Shaka era had passed,
- in the **third year** of the king's reign,
- on the **new-moon day of the month Bhadrapada**,
- **on account of an eclipse of the Sun**,
- while the king was governing at Vatapi.

### What it does not say

This is as important as what it does say. The plates do **not** say that anyone saw the eclipse. They do not say how dark it was, at what hour it came, or on which day of the week. The eclipse is only the reason for the gift. It is possible that a scholar at the court calculated it.

### Why this record?

I did not pick it because it gives a nice answer. I made a list of ten Indian eclipse records and wrote the rules for choosing first: can the text be read, is there a year, is there a real disagreement, and so on. This one got 37 of 39 points. The next one got 35.

It also matters for history. The grant is from the king's third year. If you know its date, you know when one of India's best-known kings began to rule.

## Reading an old calendar

To use the record you need to understand two things: how it counts years and how it names months.

### "534 years had passed"

The **Shaka era** is an old Indian way of counting years. It begins in 78 CE. The plates say that 534 years **had passed**.

Think of your age. When you are 20, twenty years have passed, and you are living in your 21st. In the same way, "534 passed" means you are inside the next one. That year ran from spring 612 to spring 613.

So 2 August 612 is inside it. 23 July 613 is **not**. It belongs to the following year.

### "The new moon of Bhadrapada"

Months in this calendar follow the Moon. One month is one round of the Moon, about 29 and a half days. But there were **two ways** to say where a month begins and ends:

- in one system the month ends at the **new** moon;
- in the other it ends at the **full** moon.

For half of every month the two systems use the same name. For the other half they do not.

![A line of new and full moons. With months that end at the new moon, the eclipse falls at the end of Shravana. With months that end at the full moon, the same day falls in the middle of Bhadrapada](figure:002-months "The same day in two systems. The dashed line is the eclipse. In one system it belongs to Shravana, in the other to Bhadrapada.")

For both eclipses, 612 and 613, the new moon belongs to **Bhadrapada only in the second system**. In the first it is called Shravana. Both systems were used in India. For this king the evidence is thin, so I gave each system a chance of one half.

There is one more small doubt. Extra months are added from time to time, to keep the Moon's months in step with the Sun. In 613 the name of the month depends on a boundary that is only about four hours away from the new moon.

## The puzzle: two eclipses, and neither fits

Here are the two candidates.

![Two maps. On 23 July 613 the path of the shadow crosses south India just south of Badami. On 2 August 612 it runs from North America over the Atlantic to Africa, far from India](figure:002-maps "The two paths, calculated by my program. Coastlines: Natural Earth.")

| | 2 August 612 | 23 July 613 |
| --- | --- | --- |
| Year on the plates (534 passed) | **fits** | one year too late |
| New moon of Bhadrapada | fits, in one of the two systems | fits, in one of the two systems |
| At the king's city | **night**, about 9 in the evening | 98% covered, about 11:37 in the morning |

The dates are in the old Julian calendar, as historians use them.

This is not a new discovery. Scholars have argued about it since the 1880s.

| Who | Choice | Reason |
| --- | --- | --- |
| Fleet, 1887 | 613 | a great eclipse, visible at Badami |
| Fleet, 1888 | undecided | the year on the plates points to 612 |
| Fleet, 1891 | 612 | the year must stand, and other records name unseen eclipses too |
| Kielhorn, 1902 | 612, "*not* visible in India" | the year as written |
| Ramesan, 1962 | 613 | the year was read one further on |
| Dikshit, 1980 | 613 | it was visible |

The same person changed sides. That tells you how close it is.

## My question

> Given an incomplete historical account of an eclipse, which real eclipse fits it best, and how certain can we be?

The second half is the part I care about. The scholars in the table each argued for a date. I wanted a number for how sure we can be. And I wanted to look at **all** eclipses, not only the two famous ones, and to allow the answer "none of them".

## Putting a number on "how sure"

### A cat or a zebra?

Suppose a friend calls you from a street in Patna and says, "I just saw an animal with stripes." Was it a zebra or a cat?

Every zebra has stripes, and only some cats do. So the *description* fits a zebra better. But you still say "a cat", because there are many cats in the streets of Patna and almost no zebras.

You did two things in your head. You asked **how well the description fits**, and you asked **how common the thing is to begin with**. Then you multiplied. This is called **Bayes' rule**, and it is the whole engine of my project.

<p class="formula">chance after = chance before × how well the text fits ÷ total</p>

"Before" and "after" mean before and after reading the plates. The total is the sum over all possible answers. Dividing by it makes everything add up to 100%.

The eclipse of 612 is a bit like the zebra. The year fits it better. But records that name an eclipse nobody could see are rare.

### The three numbers

For each of the 504 eclipses I multiplied three chances.

**1. How likely is it that a record names this eclipse at all?** In 1896 the scholar Franz Kielhorn checked a long list of dated Indian records by hand. From his work I counted 24 records with solar eclipses that could be used, and **3 of them** named an eclipse that could not be seen at the place. Because the count is so small, I used a standard correction that turns 3 of 24 into **14%**. So 14% of the chance goes to unseen eclipses and 86% to visible ones.

**2. How likely is it that the scribe writes this year?** Of 384 good Shaka dates in Kielhorn's list, "about 20" give a year that is **one too low**. That is **5.2%**. The year is right in 87.6%. The rest goes to other mistakes.

**3. How likely is this month?** For both leading eclipses it is 47.7%: one half for the system of months, a little less because a scribe can also write the wrong month.

And there is a fourth answer. Of 60 good eclipse records in Kielhorn's lists, 11 name an eclipse that did not happen at that time. So before reading anything I gave **18.3%** to "no eclipse fits this record".

### The calculation

You can check this with a calculator.

| | 23 July 613 | 2 August 612 |
| --- | --- | --- |
| A record names this eclipse | 86% shared by 65 = **1.32%** | 14% shared by 439 = **0.032%** |
| × the scribe writes "534" | 5.2% | 87.6% |
| × the scribe writes "Bhadrapada" | 47.7% | 47.7% |
| × the record is about a real eclipse | 81.7% | 81.7% |
| **= chances in a million** | **268** | **109** |

"No eclipse fits" gets 76 in a million, and the other 502 eclipses together get 21. The total is 474. Now divide:

- 613: 268 ÷ 474 = **57%**
- 612: 109 ÷ 474 = **23%**
- none: 76 ÷ 474 = **16%**
- all others: 21 ÷ 474 = **4%**

### Why does 613 win?

It looks strange at first. An unseen eclipse (14%) seems more likely than a year one too low (5%). So should 612 not win?

The point is how many share. The 14% is shared by about **440** unseen eclipses, and the 86% by only about **65** visible ones. So one particular unseen eclipse starts out about 41 times less likely than one particular visible one. Then the year speaks for 612, by about 17 to 1. And 41 divided by 17 is about **2.5**. Those are the final odds: 2.5 to 1 for 613.

## The answer

![Bars: 23 July 613 has 57%, 2 August 612 has 23%, no eclipse fits 16%, the other 502 together 4%](figure:002-answer "The odds after reading the record.")

Before I ran anything, I fixed what the words would mean:

| Probability | What I call it |
| --- | --- |
| over 95% | strong |
| 80% to 95% | likely |
| **50% to 80%** | **leading but open** |
| under 50% | not identified |

So the honest answer is: **23 July 613 leads, but the question is open.** By my own numbers it is something else more than four times in ten.

If 613 is right, the king's third year was in 613, and he began to rule about a year later than 612 would give.

### My first answer was different

My first result was **69%** for 613. Then I checked everything again from the start, trying to break it, and found real mistakes:

- "Visible" had two meanings. Kielhorn meant "somewhere in India", and I needed "at this place".
- I had divided his "about 20" by the wrong total.
- One record was sorted into the wrong group.

I fixed them. All of this made my favourite answer weaker: 613 fell from 69% to 57%, and 612 rose from 13% to 23%. Both versions are still in the project. The corrected one is the result.

> The most honest moment of this project was when my own check made my answer weaker.

## What could change the answer?

My result rests on a few old counts. So I changed the assumptions one at a time, 28 ways, to see what happens. 613 still leads in **23 of 28**.

The number that matters most is the share of records that name an unseen eclipse.

![As the share of records naming an unseen eclipse grows from 0 to 50 percent, the probability of 613 falls and that of 612 rises. They cross at 29 percent](figure:002-hinge "The hinge of the whole question. I used 14%. If the true share were above 29%, then 612 would lead.")

| If you believe that... | then |
| --- | --- |
| more than 29% of such records name an unseen eclipse | 612 leads |
| fewer than 2.1% of years are one too low | 613 no longer leads |
| months ended only at the new moon | "no eclipse fits" leads, with 74% |
| it does not matter at all whether an eclipse could be seen | 612 leads, with 78% |
| the Earth's clock or the exact place was a bit different | almost nothing changes |

I also changed many things at once, at random, 2,000 times. 613 came first in 70% of these tries. Its probability was mostly between 17% and 76%.

That is a wide range, and it tells you something useful. **The astronomy is not the weak point. The history is.** If somebody counts more old records, the answer will become sharper. A better computer will not help.

## Every test, explained

Before using a machine you must check it. I wrote down the limits **before** I compared anything, and I never changed them to get a pass. Some tests failed, and they are still in the table.

### Test 1: one famous eclipse

On 22 July 2009 a total eclipse crossed India. It was total in **Patna**, my home city. NASA published exact predictions for it.

| What I compared | Difference |
| --- | --- |
| Time of the greatest eclipse | 0.4 seconds |
| Start of totality in Patna | within 0.3 seconds |
| 60 Indian cities | at most 2.2 seconds, and 0.0014 in magnitude |

If your program cannot get a modern eclipse right, do not trust it with an old one.

### Test 2: 19,612 eclipses

Then I compared my program with NASA's catalogue of every eclipse from 2000 BCE to 2100 CE, of the Sun and of the Moon. My program missed none of them and added none.

![The difference from NASA's times is near zero from 500 CE to today, and grows to over 300 seconds by 2000 BCE, outside the limit](figure:002-nasa "Solar eclipses, typical difference in time from NASA's catalogue. My limits are shaded. Before 500 CE the program fails, and 613 is safely inside the part that passes.")

| Period | My limit | What I got | |
| --- | --- | --- | --- |
| 1600 to 2100 | 5 seconds | 0.84 seconds | pass |
| 500 to 1599 | 30 seconds | 7.8 seconds | pass |
| before 500 CE | 180 seconds | 309 seconds | **fail** |

These numbers are for solar eclipses, and mean that 95 of 100 are closer than this.

Why did it fail for very old eclipses? NASA's catalogue uses an older theory of the Moon than my file does. The two agree today and slowly part as you go back. With an older JPL file (DE422) the same program passes, with 45 seconds. So the difference is in the Moon, not in my program. But the test is still a fail, and I do not use the program for anything before 500 CE. The year 613 is in the part that passes.

### Test 3: the calendar

I took 60 old dates that scholars had already worked out and gave them to my calendar. The weekday, the lunar day and the year agree in all 60. The month agrees in 95%. That is a pass.

### Test 4: other people's programs

| Program | Largest difference | Limit | |
| --- | --- | --- | --- |
| Astronomy Engine | 776 seconds, 0.09 in magnitude | 120 seconds, 0.02 | **fail** |
| Swiss Ephemeris | 57 seconds, 0.004 in magnitude | the same | pass |

I had planned to use only the first one, and it disagreed. I then added the second, and I say so openly. The first program also drifts away from NASA's times as you go back, as an older theory of the Moon would. Both programs agree on what matters here: in 613 the Sun was about 98% covered at Badami near noon, and in 612 it was night.

### Test 5: does "80% sure" mean 80%?

This is the most important test, and it is one people often forget. If a weather forecast says "80% rain" on a hundred days, it should rain on about eighty of them. If it does, the forecast is **calibrated**. It is honest about how sure it is.

For my engine I did this:

1. Take a real old eclipse.
2. Write an invented record about it, with the kinds of mistakes scribes make.
3. Hide the answer and give the record to the engine.
4. See if it is right, and how sure it was.
5. Repeat 6,000 times.

![Each circle compares how sure the engine said it was with how often it was right. The circles lie close to the line of perfect honesty](figure:002-honest "The calibration of the engine on invented records that follow its assumptions. Only groups with at least ten records are drawn.")

Of the 6,000 records, 600 follow my assumptions exactly. The other 5,400 come from **nine wrong worlds**, where I broke an assumption on purpose. For example, scribes make twice as many mistakes in the year.

| What it asks | Pass mark | Result |
| --- | --- | --- |
| When my assumptions hold: how far is "how sure" from "how often right"? | at most 0.05 | 0.031 |
| In the worst of the wrong worlds? | at most 0.10 | 0.072 |
| Does a list that should hold the truth 90% of the time do so? | at least 87% | 94% |
| Is it better than a simple rule? | yes | 82% right against 53% |

The **simple rule** is what you might do without mathematics: take the year as written, and choose the largest eclipse that was visible. A comparison like this is called a **baseline**. Without it, "82% right" would tell you nothing.

### Test 6: real records

I also gave the engine 38 real dated records, with the answers hidden. It agreed with the known answer in 37 of them. If you count only the 32 that name a real eclipse, it got 31 and the simple rule got 25.

This sounds better than it is. The "known answers" are Kielhorn's, and my error rates come from his lists too. So it shows that I agree with Kielhorn, not that both of us are right.

### Checks on the checks

A small set of automatic tests runs in every rebuild. And I copied the project fresh from GitHub, rebuilt everything in about 21 minutes, and every number matched.

## What I used, what I left out, what went wrong

### Used

| Tool or source | What it did |
| --- | --- |
| JPL DE441 | positions of the Sun, the Moon and the Earth |
| JPL DE422 | an older file, only to understand the failed test |
| Skyfield and jplephem | reading those files, and time scales |
| Python, NumPy, SciPy | the calculations |
| Matplotlib, Natural Earth | figures and coastlines |
| NASA's eclipse catalogues (Espenak and Meeus) | the exam for my program |
| Surya Siddhanta, translated by Burgess (1860) | the rules of the old Indian calendar |
| Kielhorn's lists (1896) | how often such records are wrong |
| Astronomy Engine, Swiss Ephemeris | second opinions |
| uv, LaTeX | the same versions everywhere, and the paper |

### Left out on purpose

- **The king's third year.** It looks like a useful clue. But historians worked out the start of his reign partly *from this record*. Using it would be going in a circle.
- **The other nine records.** One record done carefully is better than ten done badly.
- **The plates themselves.** I worked from printed editions. I do not read the old script.

### Went wrong

- **The first answer was too strong.** 69% became 57%, as told above.
- **Two outside tests failed**: the times before 500 CE, and the first outside program.
- **A bug in the dates of the JPL file.** It comes in two halves, and my program took the wrong one. I found it before the tests.
- **A test record that gave away its answer.** Its month had been worked out by the scholar himself. I took it out.
- **Ranges that were too narrow.** In my first try with many random changes, 613 led in 88% of them. With more honest ranges it is 70%.

The full list is in the [research log](https://github.com/mradityaraj22/shadows-of-time/blob/main/RESEARCH_LOG.md).

## What is new, and what is not

**Not new.** Both dates were in print before 1892. Bayes' rule is centuries old. Calculating old eclipses is a field of its own, and others have written about Indian eclipse records, for example R. C. Kapoor.

**What I add.** I ranked **every** eclipse in two centuries, not only the two known ones. I used counted error rates, allowed "none of them" as an answer, and tested whether my confidence is honest. I did not find that done for this record in the work I read.

## What it does not show

- It does **not prove** the date.
- The error rates are small, old counts: 3 records of 24, and "about 20" of 384.
- Most of those records are later than 613 and come from other kingdoms. They stand in for this one.
- I knew both dates before I began, and a rough estimate had already favoured 613. This was not a blind study.
- The eclipse may have been calculated by a scholar at the court, not seen.
- It is one record. One case does not give a general law.
- The record is early medieval, not ancient, and it does not show that anyone predicted the eclipse.

## Say it yourself

**In one sentence.** A copper plate says a king gave away a village because of an eclipse, two real eclipses almost fit, and I worked out how likely each one is.

**In 30 seconds.** The plates give a year, a month and a reason: an eclipse of the Sun. The eclipse of 612 fits the year, but it was night in India. The eclipse of 613 was almost total at the king's city, but it is one year late. I calculated all 504 eclipses of two centuries and used old counts of how often such records are wrong. 613 leads with 57%, 612 has 23%, and there is a 16% chance that nothing fits. It is a lead, not a proof.

**Three things not to say.** Not "I proved it" or "I discovered it". Not "ancient Indians predicted this eclipse". And not that the university supports the project.

## Questions people may ask

Try to answer each one first. Then open it.

<details>
<summary>What is an eclipse of the Sun?</summary>

The Moon passes exactly between the Sun and the Earth, and its shadow falls on part of the Earth. It can happen only at a new moon.

</details>

<details>
<summary>Why is there no eclipse at every new moon?</summary>

The Moon's path is tilted by about 5 degrees. At most new moons its shadow passes above or below the Earth.

</details>

<details>
<summary>How can you know about an eclipse 1,400 years ago?</summary>

The motions of the Sun, the Moon and the Earth follow gravity and are known very exactly. I used NASA JPL's file of their positions and calculated where the shadow fell. My program agrees with NASA's catalogue within 8 seconds for 95 of 100 solar eclipses between 500 and 1599.

</details>

<details>
<summary>What is ΔT, and why does it matter?</summary>

The Earth turns a little unevenly. ΔT is the difference between a perfect clock and the turning Earth. For 613 it is about 76 minutes. Without it the shadow would land at the wrong place. Its uncertainty, about two minutes, hardly changes my answer.

</details>

<details>
<summary>What does the record say, exactly?</summary>

That a village was given when 534 Shaka years had passed, in the king's third year, on the new-moon day of Bhadrapada, because of an eclipse of the Sun, while the king governed at Vatapi. It does not say that anyone saw the eclipse.

</details>

<details>
<summary>Why does "534 years had passed" mean 612 and not 613?</summary>

The Shaka era starts in 78 CE, and 534 + 78 = 612. The years are counted when they are complete, like your age. The year after 534 complete years ran from spring 612 to spring 613.

</details>

<details>
<summary>Why did you not simply trust the year on the plates?</summary>

Because scribes made mistakes, and we know roughly how often. About 20 of 384 good dates are one year too low. A mistake in the year is unusual. But an eclipse that nobody there could see is unusual too. The question is which of the two is more unusual.

</details>

<details>
<summary>Why does 613 win, if 14% is more than 5%?</summary>

Because the 14% is shared by about 440 unseen eclipses, and the 86% by only about 65 visible ones. One particular unseen eclipse therefore starts about 41 times less likely. The year favours 612 by about 17 to 1. 41 ÷ 17 is about 2.5.

</details>

<details>
<summary>Did you discover the date?</summary>

No. Both dates were printed before 1892. I added the ranking of all eclipses, the "none" answer and the test of the confidence.

</details>

<details>
<summary>So was it 613?</summary>

It leads with 57%. By my own scale, fixed in advance, that is "leading but open". More than four times in ten the answer is something else.

</details>

<details>
<summary>What is your weakest point?</summary>

The error rates. "Unseen" rests on 3 records of 24. If the true share were above 29%, then 612 would lead.

</details>

<details>
<summary>Is it not just your assumptions in, your assumptions out?</summary>

Partly, yes. That is why they are all listed and why I changed them in 28 ways. The gain is that you can see which ones matter. The Earth's clock does not. The habits of scribes do.

</details>

<details>
<summary>You changed the numbers after the first result. Is that allowed?</summary>

It must be open, and it is. A second check found real mistakes. Fixing them made my leading answer weaker. Both versions are in the project.

</details>

<details>
<summary>Why trust counts from 1896?</summary>

I found no newer count of the same kind. Kielhorn checked 400 dates by hand. But his records are mostly later and from other kingdoms, so they are only a stand-in.

</details>

<details>
<summary>Your test records are invented. What can they prove?</summary>

Only that the engine is honest about its confidence if my picture of scribes is roughly right, and how much it can bear when that picture is wrong. They cannot prove that the picture is right.

</details>

<details>
<summary>Your program failed some tests. Why should I trust it?</summary>

It failed before the year 500, where theories of the Moon disagree. From 500 to 2100 it passed every limit, and 613 is in that range. One outside program disagreed and another agreed within a minute. All failures are listed.

</details>

<details>
<summary>Could the eclipse have been calculated, not seen?</summary>

Yes. The plates do not say. That is why I did not throw out the unseen eclipses.

</details>

<details>
<summary>Could the plates be fake?</summary>

I found no doubt about them in the works I read. But I used printed editions, not the plates. The answer "no eclipse fits" covers part of that risk.

</details>

<details>
<summary>Why did you not use the king's third year?</summary>

Because the start of his reign was worked out partly from this same record. It would be a circle. My result instead says something about the start of his reign.

</details>

<details>
<summary>Why does it matter which year it was?</summary>

It moves the start of the reign of a famous king by about a year. More generally it shows a way to say "how sure" about the past, and not only "which one".

</details>

## Words to know

| Word | Meaning |
| --- | --- |
| **Solar eclipse** | the Moon covers the Sun, fully or partly |
| **New moon** | the Moon is between us and the Sun, and cannot be seen |
| **Total, partial** | the whole Sun is covered, or only a part of it |
| **Path** | the narrow strip of ground where the eclipse is total |
| **Magnitude** | the covered part of the Sun's width, from 0 to about 1 |
| **Gamma** | how close the middle of the shadow comes to the Earth's centre |
| **ΔT (delta T)** | the correction for the uneven turning of the Earth |
| **Ephemeris** | a table of positions of the Sun, Moon and planets, such as DE441 |
| **Copper-plate grant** | a gift of land, written on copper |
| **Shaka era** | an Indian count of years that starts in 78 CE |
| **Elapsed year** | a year counted only when it is complete, like your age |
| **Bhadrapada, Shravana** | names of two months of the Indian calendar |
| **Prior** | the chance before you read the evidence |
| **Posterior** | the chance after you read it |
| **Bayes' rule** | posterior goes with prior × how well the evidence fits |
| **Calibration** | "80% sure" is right about 80 times in 100 |
| **Baseline** | the simple method you compare with |
| **Blind test** | the answer is hidden from the program |
| **Sensitivity** | how much the answer moves when an assumption changes |
| **Preprint** | a paper that its author shares openly, before any journal |

## Check it yourself

Everything is open. You need [uv](https://docs.astral.sh/uv/), and LaTeX if you want to build the paper.

```bash
git clone https://github.com/mradityaraj22/shadows-of-time
cd shadows-of-time
uv sync
uv run python scripts/reproduce.py
```

It downloads the parts of the JPL files it needs, runs every test, and compares every number with mine. It takes 10 to 30 minutes.

| Where | What |
| --- | --- |
| [The paper](/papers/002-shadows-of-time.pdf) | 10 pages. DOI: [10.5281/zenodo.25646183](https://doi.org/10.5281/zenodo.25646183) |
| [RECORD.md](https://github.com/mradityaraj22/shadows-of-time/blob/main/docs/RECORD.md) | the exact words of the plates, and what scholars said |
| [ASSUMPTIONS.md](https://github.com/mradityaraj22/shadows-of-time/blob/main/ASSUMPTIONS.md) | every number I assumed, and every later change |
| [VALIDATION.md](https://github.com/mradityaraj22/shadows-of-time/blob/main/VALIDATION.md) | the limits, written before the tests |
| [RESEARCH_LOG.md](https://github.com/mradityaraj22/shadows-of-time/blob/main/RESEARCH_LOG.md) | what failed |
| [DEFENCE.md](https://github.com/mradityaraj22/shadows-of-time/blob/main/DEFENCE.md) | more hard questions |

If you find a mistake, please [tell me on GitHub](https://github.com/mradityaraj22/shadows-of-time/issues). I will put it in the log.

### How to cite the paper

Raj, A. (2026). *Shadows of Time: Which solar eclipse does the Hyderabad grant of Pulakeshin II mean, and how certain can we be?* Preprint, not peer reviewed. Zenodo. [doi:10.5281/zenodo.25646183](https://doi.org/10.5281/zenodo.25646183)

## Sources

- J. F. Fleet, *Sanskrit and Old Canarese Inscriptions*, Indian Antiquary 6 (1877). The text and translation of the plates. His later notes on the date are in volumes 16, 17 and 20 (1887, 1888, 1891).
- F. Kielhorn, *On the Dates of the Saka Era in Inscriptions*, Indian Antiquary 25 (1896). [Scan](https://archive.org/details/in.ernet.dli.2015.207412)
- F. Kielhorn, *A List of Inscriptions of Southern India*, Epigraphia Indica 7 (1902 to 1903), appendix.
- R. Sewell and S. B. Dikshit, *The Indian Calendar* (1896). [Scan](https://archive.org/details/indiancalendarwi00sewerich)
- E. Burgess, *Translation of the Sûrya-Siddhânta* (1860). [Link](https://doi.org/10.2307/592174)
- N. Ramesan, *Copper Plate Inscriptions of Andhra Pradesh Government Museum, Hyderabad* (1962), and D. P. Dikshit, *Political History of the Chalukyas of Badami* (1980).
- R. S. Park and others, *The JPL Planetary and Lunar Ephemerides DE440 and DE441* (2021). [Link](https://doi.org/10.3847/1538-3881/abd414)
- F. Espenak and J. Meeus, *Five Millennium Catalog of Solar Eclipses*. Eclipse predictions by Fred Espenak and Jean Meeus (NASA's GSFC). [Link](https://eclipse.gsfc.nasa.gov/SEpubs/5MKSE.html)
- F. R. Stephenson, L. V. Morrison and C. Y. Hohenkerk, *Measurement of the Earth's rotation: 720 BC to AD 2015* (2016). [Link](https://doi.org/10.1098/rspa.2016.0404)
- R. C. Kapoor, *The Kurtakoti Grant: The Earliest Known Indian Record of a Total Solar Eclipse* (2024). [Link](https://doi.org/10.3724/sp.j.1440-2807.2024.27.02.03)

The paper has the full list. This is an independent student project. The University of Edinburgh, where I study, has not reviewed, funded or endorsed it.
