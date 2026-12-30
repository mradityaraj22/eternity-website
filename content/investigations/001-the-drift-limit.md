---
number: "001"
title: The Drift Limit
status: Published
question: How accurately can a changing quantum computer be measured, however many shots are taken?
summary: A quantum computer slowly changes while it is being measured, so taking more and more readings can make the answer worse. I worked out the best promise any method can make, and a simple plan that almost reaches it. Then I tested the plan on published data from a real qubit.
code: https://github.com/mradityaraj22/drift-limit
paper: /papers/001-the-drift-limit.pdf
preprint: https://doi.org/10.5281/zenodo.25796771
---

## The whole story in one minute

Imagine weighing a block of ice. The scale is a little shaky, so you weigh the block many times and take the average. Ten weighings are better than one. A thousand are better than ten. But the ice is melting. After a million weighings, most of your numbers describe ice that is already gone, and the average is wrong.

A quantum computer is like that block of ice. One answer needs thousands of repeated readings, and the machine slowly changes while they are taken.

I asked: **what is the best anyone can do?** I found three things.

1. **There is a limit.** After some point, more readings do not help. I can calculate where that point is.
2. **The limit has a simple rule.** To be twice as accurate, you need a machine that changes eight times more slowly.
3. **A simple plan almost reaches it.** Measure slowly changing things first and fast changing things last. Trust new readings more than old ones. Throw the oldest away.

This page explains all of it from zero. You do not need to know what a quantum computer is. If you read to the end, you should be able to answer questions about the paper yourself.

## Start here: what is a qubit?

### First, a bit

An ordinary computer stores everything as **bits**. A bit is a tiny switch. It is either 0 or 1, never anything else. A photo, a song and this page are all long rows of 0s and 1s.

### Now, a qubit

A **qubit** is the quantum version of a bit. Picture an arrow inside a ball. If the arrow points straight up, call it 0. If it points straight down, call it 1. An ordinary bit can only do these two things. The arrow of a qubit can point in **any direction**: up, down, sideways or anywhere between.

When it points somewhere between, people say the qubit is in a **superposition** of 0 and 1.

![Left, a bit: an arrow that points up for 0 or down for 1. Right, a qubit: an arrow in any direction. Reading it gives 0 in 70 of 100 readings and 1 in 30 of 100](figure:001-qubit "A bit has two positions. A qubit can point anywhere, but each reading gives only 0 or 1. The direction of the arrow sets how often each one comes.")

### The strange part: reading it

You can never look at the arrow itself. When you read a qubit, nature gives you only a 0 or a 1. The direction of the arrow decides the **chances**. An arrow that points almost up gives 0 most of the time. An arrow that points sideways gives 0 and 1 equally often, like a fair coin.

Reading also **destroys** the direction. After you read a 0, the arrow points to 0, and the old direction is gone.

In mathematics, a qubit is two numbers, *a* and *b*. The chance of reading 0 is the square of the size of *a*. The chance of reading 1 is the square of the size of *b*. The two chances add up to 1.

<p class="formula">chance of 0 = |a|²,&nbsp;&nbsp; chance of 1 = |b|²,&nbsp;&nbsp; |a|² + |b|² = 1</p>

For the arrow in the drawing, the chance of 0 is 0.7 and the chance of 1 is 0.3.

### One shot

So one reading tells you very little. If you get a 0, was the chance 70%, or 50%, or 99%? You cannot know.

The only way is to prepare the same qubit again, read it again, and repeat. Each repeat is called a **shot**. After many shots you count.

It is like finding out whether a coin is fair. One toss tells you almost nothing. A thousand tosses tell you a lot.

### Turning counts into one number

It is handy to write **+1** for each 0 and **−1** for each 1, and take the average. If 70 of 100 shots give 0, the average is 0.7 − 0.3 = **0.4**. An average of +1 means always 0. An average of −1 means always 1. An average of 0 means half and half.

This average is what my paper is about. When I say "the value", I mean the average you would get with endless shots on a machine that never changed.

### Settings: different questions to the same qubit

You can also ask the arrow other questions: "do you point left or right?" or "do you point to the front or the back?" Each question is called a **setting**. The usual names are Z, X and Y. The answer is again only one of two outcomes.

In my paper, one shot can use only **one** setting. If you need to know all three, you must divide your shots among them. Remember this, because it becomes important later.

### What is a quantum computer, then?

It is a machine with several qubits. Small operations, called **gates**, turn the arrows and link the qubits together. A list of gates is a **circuit**. You run the circuit, read the qubits, and start again. Linked qubits can be **entangled**, which means their outcomes match in ways that separate qubits cannot. You do not need entanglement to follow my paper.

A qubit can be built in many ways. In this project the real one is a **trapped ion**: a single charged atom held in place by electric fields.

Quantum computers are not faster at everything. The hope is that they will be much better at a few special jobs, such as calculating how molecules behave. Many of those jobs end the same way: with an average over a very large number of shots.

> A qubit never shows you its arrow. It only gives you 0 or 1, so every answer is an average over many shots.

## Why one answer needs many shots

Suppose the true value is 0.4 and nothing changes. Then the average gets closer to 0.4 as you add shots. It wobbles a lot at first and then settles.

![The running average of a simulated steady qubit wobbles at first and settles at the true value 0.4 as shots grow from 10 to 10,000](figure:001-average "A simulation of a steady machine. The shaded band shows where 95 of 100 such averages lie at each number of shots.")

How fast does it settle? The usual size of the error falls like this:

<p class="formula">chance error ≈ 1 / √n</p>

Here *n* is the number of shots and √ is the square root. With 100 shots the error is about 0.1. With 10,000 shots it is about 0.01. **To be ten times better you need a hundred times more shots.** That is expensive, and it is why people run a very large number of them.

### An answer needs a plus-minus

An honest answer is not only a number. It is a number with a margin, such as "0.40 ± 0.02". This range is called an **interval**. The number after the ± is the **half-width**.

"A 95% interval" is a promise: if I do the whole thing again and again, my range holds the true value at least 95 times in 100. How often the range really holds the truth is called its **coverage**. A good method has a small half-width **and** keeps its coverage. Either one alone is easy. "Somewhere between −1 and 1" is always true and completely useless.

## The problem: the machine changes while you read it

Everything so far assumed a machine that stays the same. Real ones do not. The temperature moves a little. Stray electric and magnetic fields change. The electronics that control the qubit wander. So the arrow you prepare this morning is not quite the arrow you prepare this afternoon. This slow change is called **drift**.

Now averaging has a second enemy. The first enemy is chance, and more shots defeat it. The second is **staleness**: old shots describe a machine that no longer exists. More shots make this one *worse*, because you have to reach further back in time.

![A simulated machine whose true value falls from 0.75 to 0 over 10,000 shots. The average of all shots is about 0.38, but the value now is 0](figure:001-drift "A simulated drifting machine. The average of all 10,000 shots describes the middle of the run. The value now is somewhere else.")

The two enemies pull in opposite directions:

- few shots: little staleness, but a lot of chance;
- many shots: little chance, but a lot of staleness.

So there must be a best point in the middle.

![Chance error falls with more shots, staleness grows with more shots, and their sum is lowest near 10,000 shots](figure:001-two-errors "The two errors for a machine that moves at most one millionth per shot. They are equal at 10,000 shots, each about 0.01. The dashed line is their sum.")

> More data is not always better. Old data about a changing thing is wrong data.

## The question I asked

> How accurately can the *present* value of a drifting quantum computer be known, however many shots are taken? And which order of measurements gets closest to that limit?

The word "present" matters. If you only want to know what the machine was like on average during the run, averaging is fine. But if you want to use the machine now, you need its value now.

## The rules of the game

To prove something you must first say exactly what is allowed. Scientists call this a **model**. Mine has five rules.

1. **One shot, one setting, one outcome.** Each outcome is a number between −1 and +1.
2. **Each setting has a hidden true value** that can move with time.
3. **Each setting has a speed limit.** The true value of setting *i* moves by at most *ρᵢ* per shot. The letter ρ is Greek and is said "rho". For example, ρ = 0.000001 means at most one millionth per shot.
4. **The answer you want is a mix of the settings, now.** For example, 1 × the first + 0.6 × the second. Many real quantities, such as the energy of a molecule, are mixes like this.
5. **You report at a fixed time.** You cannot wait for a lucky moment and stop there.

The speed limit ρ is an **assumption**. You must know it from somewhere else, for example from earlier tests of the machine. If it is wrong, my promise is wrong too. I come back to this below, because it is the weakest point of the whole idea.

## Idea 1: trust new shots more

An ordinary average gives every shot the same say. That is a mistake when the machine drifts. A shot from a moment ago should count more than a shot from an hour ago.

The best rule for one setting turns out to be simple. Draw a straight line that falls with age. The newest shot counts most, older shots count less, and past a certain age a shot counts **nothing**.

![Ordinary averaging gives all shots equal weight. My plan gives the newest shots the most weight, falling in a straight line to zero for old shots](figure:001-weights "How much each shot counts.")

Now I can write down the promise. In the paper this is **Theorem 1, the safe interval**:

<p class="formula">H = z · √(sum of the squared weights) + sum of (weight × speed limit × age)</p>

*H* is the half-width, the number after the ±. The first part is chance. The second part is staleness: a shot that is *a* shots old can be wrong by at most ρ × *a*. The number *z* sets how sure you want to be. For 95% it is about 2.72 here.

I call it "safe" because it is true for any number of shots and any drift inside the speed limit. It rests on a classical result about sums of random numbers, by Hoeffding (1963) and Azuma (1967).

## Idea 2: slow things first, fast things last

Now suppose you need several settings, and they drift at different speeds. You have one machine and one queue of shots. Who goes first?

Think of cooking a dinner with rice, a curry and ice cream. You do not take the ice cream out first. It would melt while you cook the rest. What spoils fastest must come last.

Measurements are the same. A reading of a fast-drifting setting spoils quickly, so take it just before you report. A reading of a slow setting stays fresh, so it can be taken early.

The paper proves this. Draw one line for each setting. The height of the line says **how much a shot is worth** if you take it at that moment. A fast-drifting setting has a steep line, because its shots lose value quickly with age. The rule is: **at every moment, measure the setting whose line is highest.**

![Three lines show the worth of a shot for a slow, a medium and a fast drifting setting. Slow is highest at first, then medium, then fast just before the report](figure:001-order "Three settings that matter equally, with 60,000 shots. The bar below shows which one is measured when.")

Two straight lines can cross only once. So once a steeper line gets on top, it stays there. That means each setting is measured in **one single block**, from the slowest to the fastest, and with three settings you change over at most twice. This is **Theorem 2, the best plan**.

### How much does the right order help?

I compared it with a good plan that keeps mixing all settings evenly. The interval is shorter by:

| How different the drift speeds are | Typical gain from the right order |
| --- | --- |
| up to 100 times | 14.3% |
| up to 10 times | 9.6% |
| up to 3 times | 4.9% |

This is a **modest** gain. The order is a nice result, but it is not the main one. It helps more when changing the setting costs time. In my test problems, if each change costs as much time as 1,000 shots, my order is 17% better than taking the settings in turn. With no lost time it is 10%.

## Idea 3: the limit nobody can beat

A good plan is one thing. But maybe someone cleverer will find a better one next year? The most important part of the paper says: **not much better, ever**, under these rules.

How can you prove something about methods nobody has invented yet? With a trick that is easy to follow.

Imagine **two machines**, A and B.

- Both obey the speed limit.
- For most of the run they are **exactly the same**.
- Near the end they slowly move apart.
- At the moment of the report, their true values are far from each other.

![Two imaginary machines have the same value for most of the run and then separate, one up and one down, ending far apart](figure:001-two-machines "The two imaginary machines behind the proof.")

Now somebody gives you data from one of them and asks: A or B? The two differed only near the end, and only a little, so the data look almost the same. **No test can tell them apart reliably.** There is a classical result, by Neyman and Pearson, that says exactly how good the best possible test can be.

Here is the catch. If a method promised a very short interval, that interval could not contain both values. So the method would be able to tell A from B. But that is impossible with so little data. So **no method can promise an interval that short**. This is **Theorem 6, the limit**.

### What about a clever method that decides as it goes?

Someone could say: "My method looks at the first results and then chooses what to measure next." This does not help. At each moment, one setting tells the two machines apart best. Whatever another setting would show, you could imitate it by taking the data of the best one and adding random noise. Adding noise never gives you new knowledge. So the limit holds for those methods too.

> To prove that nobody can do it, I show that anyone who did would be able to tell apart two machines that cannot be told apart.

## The eight-times rule

Now the result that is easiest to remember. Let us find it with school mathematics, for one setting.

- With *n* recent shots, the chance error is about 1/√n.
- The staleness is about ρ × n, because the oldest shot is *n* shots old.
- The best point is where the two are about equal: 1/√n = ρ × n.
- Solve it: n = 1/ρ<sup>2/3</sup>. Put it back: both errors are about **ρ<sup>1/3</sup>**, the cube root of the drift speed.

Try it with numbers. If ρ is one millionth, the best *n* is about 10,000 shots, and each error is about 0.01.

Now make the machine eight times steadier. The cube root of 8 is 2. So the error is halved, to 0.005, and the best *n* becomes 40,000.

> To be twice as accurate, the machine must be eight times steadier. Taking more shots cannot replace that.

The exact version, for one setting at 95%, slow drift and enough shots:

| | Half-width | If ρ is one millionth |
| --- | --- | --- |
| My safe plan promises | about 2.81 × ρ<sup>1/3</sup> | ± 0.028 |
| Nobody can promise less than | about 2.01 × ρ<sup>1/3</sup> | ± 0.020 |

In this example the safe plan uses only the last 28,000 shots or so. If you had a billion shots, it would still use only those.

### Closing the gap: the sharp plan

There is a gap between 2.81 and 2.01. The safe plan is about 40% longer than the limit. Is the limit too low, or is my plan too careful?

The plan was too careful. Its formula works for *any* number of shots, even three, and pays for that. If you have many independent shots, you can use the bell curve instead. That gives the **sharp plan**. Its interval is **at most 0.2% longer than the limit** in my tests, and the formula says 0.17%.

There are conditions. The drift must be slow, the shots must be independent, the number of settings must be fixed, and there must be more shots than the plan needs. With too few shots the gap can grow to 19%.

So inside this model, the question is almost completely answered. The limit is real, and a simple plan nearly touches it.

## What a million shots do

I tried this on a simulated machine with two settings. The first counts fully and moves at most one millionth per shot. The second counts 0.6 and is about three times steadier.

![Error against number of shots. Averaging everything improves until 10,000 shots and then rises to 0.59 at a million. The sharp plan stays flat at 0.026](figure:001-more-shots "A simulation. Averaging gets better, and then much worse. The orange line is a typical error and the plum line is a 95% promise, which must also cover bad luck. That is why orange can be lower for a while.")

| Shots | Typical error of averaging everything |
| --- | --- |
| 1,000 | 0.051 |
| 10,000 | 0.017 |
| 100,000 | 0.059 |
| 1,000,000 | **0.59** |

Between 10,000 and 1,000,000 shots, a hundred times more data made the answer about **35 times worse**.

The dangerous part is that averaging does not notice. At a million shots its usual formula says "± 0.003". The real error is about 200 times bigger. It is very sure and very wrong.

My safe plan says ± 0.036, uses only the last 51,385 shots, and its typical error is 0.015. The sharp plan says ± 0.0259, and the limit is 0.0259.

## Trying it on a real qubit

A simulation only shows that the mathematics fits itself. I wanted real data. I do not own a quantum computer, so I used measurements that other scientists had published.

**The data.** Timothy Proctor and others published a study of drift in 2020, together with every single outcome. Their qubit was one ytterbium atom with an electric charge, held about 34 thousandths of a millimetre above a chip and controlled with microwaves.

### The experiment: a clock hand

It is called a **Ramsey experiment**, and it works like a stopwatch.

1. Tip the arrow over so that it lies flat.
2. Wait. While you wait, the arrow turns like the hand of a clock.
3. Tip it again and read it. The outcome depends on where the hand was.

![A clock hand starts level, turns during the wait, and after the same wait later in the day ends in a different place because the rhythm changed](figure:001-ramsey "The idea of a Ramsey experiment. If the rhythm changes a little, the hand ends in another place after the same wait.")

If the rhythm of the hand changes only a little, a short wait does not show it. After a long wait the small changes have added up, and the hand is somewhere else. So a **long wait feels drift strongly and a short wait hardly feels it**. That gives settings with very different drift speeds, exactly what my plan is made for.

There were 14 circuits, with waits of 1, 2, 4, 8 and so on up to 8,192 steps. All 14 were run once per round. A round took 4.9 seconds, and there were 6,000 rounds, so about eight hours.

![Average outcome over eight hours for three circuits. The shortest wait stays near zero, the middle one makes one slow wave, and the longest swings between minus one and plus one several times](figure:001-real-drift "Real data from the qubit. This is one machine on one day. The longer the wait, the more the outcome wanders.")

Look at the orange line. In one stretch of about 49 minutes the average went from about −0.94 to +0.98. That is almost from one end of the scale to the other.

The picture at the top of this page is made from this data. From front to back it shows the 6,000 rounds, and from left to right the 14 circuits. The height of the sea is the average outcome. The glowing ion, the light and the colours are artistic.

### How do you test when nobody knows the truth?

In a simulation I know the true value. For a real qubit nobody does. So I did what you do with a weather forecast: **make the forecast, then look at what happens next.**

1. Use the first four hours to find a speed limit for each circuit.
2. Move into the second four hours. At a chosen moment, make a report with a ±.
3. Compare it with the average of the **next 50 rounds**, which the method has not seen.
4. Allow for the noise and the drift of those 50 rounds too. If the difference is within that, count it as "agrees".
5. Do this again and again.

I wrote these rules down and saved them, with a time stamp, **before** I opened the outcomes. I also practised on 60 invented runs first. This matters. If you choose the rules after seeing the result, you can always find rules that make you look good.

### The result

| | My plan | Averaging everything |
| --- | --- | --- |
| Reports that agreed with what came next | **98.4%** | 28.7% |
| The same, but with equal allowance for both | **98.4%** | 39.6% |
| Typical error, for the six drifting circuits together | **0.10** | 0.44 |

Why the second row? My ± is wide, between 0.30 and 0.65. A wide range agrees more easily. So I gave ordinary averaging the same wide range. It still agreed only 39.6% of the time.

The next drawing is my favourite result. It asks: if you simply average the latest rounds, how many should you take?

![Error against how many of the latest rounds are averaged. It falls until 96 rounds and then rises. My plan has error 0.10](figure:001-real-error "Real data. Beyond about 96 rounds, more data made the answer worse. The shaded strip is the noise of the comparison itself. I drew this curve after the test.")

With 12 rounds the error is 0.24. With 96 rounds it is 0.11. With all of them it is 0.44. So this is not only a story about simulations. **On a real qubit, more data made the answer worse.**

How do I know that drift is the reason? I shuffled the outcomes in time, like a deck of cards. The numbers are the same, but the drift is destroyed. Now averaging everything has an error of only 0.06, which is just the noise of the comparison. So the damage came from the drift.

## Where my plan lost

It would be easy to stop here. But I also tried two more published runs from the same laboratory, with less drift, and I compared six other methods.

![Typical errors on three real runs. On the drifting run my plan has 0.12, averaging 0.39 and a trend line 0.09. On the two calmer runs averaging has 0.05 and 0.04 and my plan 0.12 and 0.13](figure:001-runs "Typical error on three real runs. On the calmer machines, plain averaging wins.")

- **On the drifting run** my plan is far better than averaging. But a simple straight-line trend is better still: 0.09 against 0.12.
- **On the two calmer runs plain averaging wins.** Its error is less than half of mine.

Why? My plan makes a **promise**. It has to be ready for the fastest drift that it cannot rule out. When the machine is in fact calm, this care costs accuracy. It is like carrying an umbrella every day. On dry days you carried it for nothing.

The other methods make no such promise. One of them, a Kalman filter, does give a range of its own, and a much shorter one. On the drifting run that range agreed only 82.8% of the time.

> If your machine hardly drifts and you only want a small typical error, just average. My plan is for when you need a promise about the value now.

On these two runs my reports agreed 99.8% and 97.5% of the time. That sounds great, but it was an **easy test**. The allowed difference was ±0.46 to ±0.59, on a scale from −1 to +1. Averaging with the same allowance agreed 93.0% and 99.6% of the time.

## When the promise breaks

The whole promise stands on the speed limit ρ. So I broke it on purpose, in simulation.

![How often the safe interval holds the truth. 99.6% when the drift is as fast as allowed, 91% at twice, 0.3% at five times, 87% and 84% after a sudden jump](figure:001-fails "How often the safe interval holds the true value when the machine breaks the rules. The promise is 95%.")

- If the machine drifts **twice** as fast as I assumed, the interval holds the truth 91% of the time instead of 95%.
- At **five times** as fast, it holds the truth almost never: 0.3%.
- After one **sudden jump** at a random moment, it is 84% to 87%.
- The worst case is a jump just before the report, in the newest 2% of the shots. Then it is **0%**.

And the method gives no warning. It simply gives you a wrong range with full confidence.

### So where does ρ come from?

You can measure it first. Watch the machine for a while, cut the time into blocks, and see how fast the block averages move. Add a margin for noise. The paper shows how to do this so that the speed limit is right with, for example, 99% confidence. In simulation this made the interval 27% longer than if I had known the true speed.

But there is a condition that no mathematics can remove. The machine must show its **top speed while you watch it**. If it speeds up later, no earlier data can tell you.

## Every test, explained

Before each experiment I wrote down what would count as a pass, and saved it with a time stamp in the history of the project. This is called a **pass mark**. There are 21 tests, named A to U. Here they are in plain words.

### Is the plan really the best one?

These tests check the mathematics with brute force.

| Test | What it asks | Pass mark | Result |
| --- | --- | --- | --- |
| A | Try **every possible order** on 40 tiny problems. Does any beat my plan's calculated best? | none | none did |
| B | Give the same problems to a different program, written by other people. Same answer? | within 0.01% | within 0.000004% |
| C | Shots are whole numbers, and my formula is smooth. How much is lost by rounding, on 800 problems? | at most 1% | at most 0.00008% |
| H | Is my order better than good mixing, when speeds differ up to 100 times? | 10% in the middle case | 14.3% |
| R | With only 6 to 10 shots, does a small search get near the true best? | within 1% | within 0.02% |

### Does the interval keep its promise?

Here I invent a machine, so I know the true value. I run the method thousands of times and count how often the interval holds the truth. That is the **coverage**. For D and J I used 4,000 repeats for each of 30 combinations of problem and drift, some of them as nasty as the rules allow.

| Test | What it asks | Pass mark | Result |
| --- | --- | --- | --- |
| D | Does the safe interval hold the truth often enough? | 95%, minus the wobble of the test | lowest 99.6% |
| J | Does the sharp interval? | the same | lowest 94.5% |
| P | If I measure the speed limit first, is everything still right? And what does it cost? | speed right 99%, interval right 95%, at most 50% longer | 100%, 100%, 27% longer |
| Q | If time is lost at each change of setting, does the promise hold and does the order help more? | yes to both | yes, the gain grows from 10% to 17% |

**Why is 94.5% a pass when the promise is 95%?** Because 4,000 repeats also wobble. If you toss a fair coin 4,000 times, you rarely get exactly 2,000 heads. The wobble here is about 0.34 points. My rule allows three times that, so anything above about 94% fits a true 95%.

**Why is 99.6% not perfect news?** Because it means the safe interval is longer than it has to be. It is too careful. That is why I built the sharp one.

### Is the limit really the limit?

| Test | What it asks | Pass mark | Result |
| --- | --- | --- | --- |
| E | Take my first, simpler limit. Does even the best possible test make too many mistakes there? | over 5% | 9.8% or more |
| I | Take the final limit. Go 3% below it and 3% above it. Does the best test fail just below and succeed just above? | over 5%, then under 5% | 5.7% or more, then 4.3% or less |
| F | How many times longer than the limit is the safe plan? | at most 1.65 | at most 1.397 |
| K | And the sharp plan? | at most 1.02 | at most 1.0019 |

Test I is the most telling one. It shows that the limit sits in the right place: just below it the task is impossible, and just above it the two machines can be told apart.

### Does it work on a simulated quantum computer?

I simulated a small device with four linked qubits, whose energy is a mix of three settings, X, Y and Z.

| Test | What it asks | Pass mark | Result |
| --- | --- | --- | --- |
| G | Is the interval right on this device, and is the plan close to the best? | 95%, within 1% | both, **after I fixed an error** |
| L | Does my simulator give outcomes with the right chances? | within 4.5 standard errors | within 1.8 |

### Does it work on real qubits?

| Test | What it asks | Pass mark | Result |
| --- | --- | --- | --- |
| M | Do my reports agree with the next 50 rounds? | at least 90% | 98.4% |
| N | Is averaging everything clearly worse? | clearly | 0.44 against 0.10 |
| O | Do the speed limits from the first half hold in the second half? | none broken | none of 14 |
| S | The same as M on two more runs | at least 90% | 99.8% and 97.5%, but an easy test |
| T | In the run that drifted, is averaging worse for the circuit I picked in advance? | clearly | 0.36 against 0.25 |
| U | In the stabilised run, is averaging *not* worse, as I expected? | not clearly worse | 0.23 against 0.30 |

All 21 tests pass. Please do not read that as "everything is perfect". G passed only after a repair. S is easy. T is weak: with some other choices for measuring the speed limit, the difference is no longer clear.

### Checks on the checks

- A **second program**, which shares no code with the first and starts from the original files, recalculated the main real-data result. It got 97.4% and 28.7%. Its reports start at slightly other rounds, which explains the small difference.
- I downloaded a **fresh copy** of the project and rebuilt everything. All 20 result files came out the same.
- The code has its own small tests, 34 cases, which run in every rebuild.

## What I used, what I dropped, what went wrong

### Used

| Tool | What it did |
| --- | --- |
| Python and NumPy | all the calculations and simulations |
| SciPy | finding roots and best points, and the bell curve |
| cvxpy | the second, independent solver for test B |
| Matplotlib | the figures in the paper |
| pytest | the small automatic tests |
| uv | installing exactly the same versions on any computer |
| LaTeX | the paper |
| Data of Proctor and others (2020) | three real runs of trapped-ion qubits, free to use with credit |

### Not used

- **My own quantum computer.** I replayed published measurements. I did not run a machine.
- **Any claim of "quantum advantage".** This is mathematics and statistics *for* quantum computers.

### Tried and dropped

- **My first idea** was a system that chooses measurements by itself and decides when to stop. When I searched, I found that most of it had been done. Hart and Cîrstoiu (2026) already stop early with a guarantee that survives drift. But their guarantee is about an average over the run, not about the value now. That gap became my question.
- **My first limit** used a simpler inequality. It was correct but too weak. Calculating the best test directly raised the limit by 18%.

### Went wrong

- **A test that passed for the wrong reason.** The simulated device "passed" at first, because the interval always held the truth. But the interval was **26 times too wide**. Two drift speeds differed only in the last decimal place, and my solver put them in the wrong order. My pass mark looked only at coverage, so it could not see this. I fixed the solver, added a new test, and made the pass mark stricter.
- **A crash with very few shots.** The program stopped with an error when there were almost no shots to share. It never gave a wrong answer. It is fixed.
- **Sentences that were too strong.** When I checked the proofs line by line, no theorem was false, but several sentences claimed too much. I corrected them.
- **A missing credit.** I had missed an important older paper. It is in the next section.

The full list is in the [research log](https://github.com/mradityaraj22/drift-limit/blob/main/RESEARCH_LOG.md).

## What is new, and what is not

**Not new.** The tools are classical. For one setting, the cube-root rule is known mathematics. People who build very exact clocks have studied since the 1960s how averaging for too long stops helping. If the order of measurements is fixed in advance, Juditsky and Nemirovski (2009) already had a nearly best method and a limit close to it.

**What I add.** Several settings compete for the same shots while all of them drift. For that case I give the best order, and a limit that also covers methods that decide as they go.

**What I can honestly say.** I did not find this in the work I read. That is a statement about my search, which was short. It is not proof that nobody has done it.

## What it does not show

- The real data come from **one laboratory and one kind of qubit**. Other machines may behave differently.
- The speed limit ρ must come from outside, and the method does not notice when it is wrong.
- A steady speed limit is a model. Real machines sometimes jump.
- The plan makes the **guaranteed** error small, not the typical one.
- One setting per shot. Cleverer joint measurements are not covered.
- Time is counted in shots. Shots of different lengths are not covered.
- On the real qubit, the right order made the guaranteed interval 20% shorter, but the actual error only 6% smaller. That run is too short to confirm a real gain.
- The size of the speed limits on the real runs depends on a choice I made: how long the blocks are when I measure them. I tried other lengths afterwards and show them in the paper.

## Say it yourself

**In one sentence.** If a machine changes while you measure it, more measurements stop helping, and I worked out exactly where they stop.

**In 30 seconds.** A quantum computer gives an answer only as an average over many shots. But the machine drifts while you take them, so old shots go stale. I proved a limit on how well you can know its present value, however many shots you take. To halve the error, the machine must be eight times steadier. A simple plan almost reaches the limit: measure slowly drifting things first, fast ones last, and trust new shots more. On published data from a real qubit, its reports agreed with what happened next 98% of the time, and ordinary averaging only 29%.

**And the honest second half.** On machines that hardly drift, ordinary averaging had a smaller error than my plan. And the promise holds only if you know how fast the machine can drift.

## Questions people may ask

Try to answer each one first. Then open it.

<details>
<summary>What is a qubit, in one breath?</summary>

The quantum version of a bit. Think of an arrow that can point anywhere between 0 and 1. When you read it you get only 0 or 1, with chances set by the direction of the arrow.

</details>

<details>
<summary>Why not simply read the arrow once, very carefully?</summary>

Nature does not allow it. One reading gives one 0 or 1 and destroys the direction. You must prepare the qubit again and repeat.

</details>

<details>
<summary>What does "drift" mean here?</summary>

The true value of what you measure slowly changes during the run, because the temperature, stray fields or the control electronics change. I assume it changes by at most ρ per shot.

</details>

<details>
<summary>Why can more shots make the answer worse?</summary>

More shots means older shots. They describe an earlier machine. After a point, the harm from old data is bigger than the help against chance.

</details>

<details>
<summary>Why eight times?</summary>

The chance error is about 1/√n and the staleness about ρ × n. They are equal when the error is the cube root of ρ. The cube root of 8 is 2, so eight times steadier means half the error.

</details>

<details>
<summary>Why is the fastest-drifting setting measured last?</summary>

Its readings go stale fastest, so they should be the freshest when you report. In the proof, each setting has a line that shows the worth of a shot against its age. You always measure the highest line. Two straight lines cross only once, so the steepest one is on top only at the end.

</details>

<details>
<summary>How can you prove that nobody can do better?</summary>

I build two imaginary machines that obey the rules, give almost the same data, and have very different values at the end. A method with a shorter promise could tell them apart. The best possible test cannot. So no such method exists.

</details>

<details>
<summary>What if a method chooses its next measurement after looking at the data?</summary>

It is covered. For telling the two machines apart, one setting is best at each moment. The data of any other setting can be imitated by taking that one and adding noise, so clever choosing gains nothing.

</details>

<details>
<summary>What is the difference between the safe and the sharp interval?</summary>

The safe one is true for any number of shots but about 40% longer than the limit. The sharp one uses the bell curve. It needs many independent shots, and is then at most 0.2% longer than the limit when the drift is slow.

</details>

<details>
<summary>You promised 95% and got 99.6%. Is that good?</summary>

It keeps the promise, but it shows that the safe interval is longer than necessary. The sharp interval covers about 95% in the worst case, which is what it should do.

</details>

<details>
<summary>Did you use a real quantum computer?</summary>

I did not run one myself. I used every outcome of three published runs of trapped-ion qubits from one laboratory. The rest is mathematics and simulation.

</details>

<details>
<summary>How can you test it on a real qubit if nobody knows the true value?</summary>

Like a weather forecast. I make a report and compare it with the next 50 rounds, allowing for their noise and drift. I fixed these rules before opening the outcomes.

</details>

<details>
<summary>Is 98.4% the chance that your interval holds the true value?</summary>

No. It is how often my reports agreed with a noisy average of the next rounds. The true value stays unknown. Also, the 628 reports overlap in time. They cover only about 79 separate stretches.

</details>

<details>
<summary>Is averaging eight hours a fair opponent?</summary>

It is the extreme case. Averaging only the last 96 rounds is almost as good as my plan: 0.11 against 0.10. But you learn that 96 was right only afterwards. My plan calculates its length before, and gives a promise.

</details>

<details>
<summary>Does your method always win?</summary>

No. On two calmer runs plain averaging had less than half my error. On the drifting run a straight-line trend was a little better. My plan is for a promise about the present value, not for the smallest typical error.

</details>

<details>
<summary>What happens if the speed limit is wrong?</summary>

The promise is gone. If the machine is twice as fast, the interval holds the truth 91% of the time. At five times it is almost never. The method does not warn you. If your limit is too *high*, you lose little: twice too high makes the interval only about 26% longer.

</details>

<details>
<summary>Where do you get the speed limit?</summary>

From watching the machine first. The paper gives a way to turn that into a limit with, say, 99% confidence. It works only if the machine shows its top speed while you watch.

</details>

<details>
<summary>What about sudden jumps?</summary>

My model does not cover them. A jump just before the report breaks the promise completely.

</details>

<details>
<summary>Is this new?</summary>

The tools are old, and the case of a fixed order was known. I did not find the case where several drifting settings compete for shots, with a limit that covers methods that choose as they go. My search was short, so I do not claim to be the first.

</details>

<details>
<summary>What is the point of all this?</summary>

It tells you when to stop. Once you have used the shots that matter, more of them are wasted time. If the answer is still not good enough, only a steadier or a faster machine will help.

</details>

## Words to know

| Word | Meaning |
| --- | --- |
| **Bit** | a 0 or a 1 |
| **Qubit** | the quantum version of a bit, an arrow that can point in any direction |
| **Superposition** | the arrow points somewhere between 0 and 1 |
| **Shot** | one run of the circuit with one reading |
| **Setting** | which question you ask the qubit, such as X, Y or Z |
| **Circuit** | a list of operations on the qubits |
| **Drift** | slow change of the machine |
| **ρ (rho)** | the speed limit: how far a true value may move per shot |
| **Interval** | a range such as 0.40 ± 0.02 |
| **Half-width** | the number after the ± |
| **Coverage** | how often the interval holds the truth |
| **Theorem** | a statement with a proof |
| **Lower bound, or limit** | a proof that nobody can do better than this |
| **Simulation** | an invented machine inside a computer, where I know the truth |
| **Baseline** | the simple method you compare with |
| **Pass mark** | what counts as success, written down before the test |
| **Median** | the middle value when you sort a list |
| **Trapped ion** | a charged atom held by electric fields, used as a qubit |
| **Ramsey experiment** | tip, wait, tip, read: a way to see how steady a qubit's rhythm is |
| **Preprint** | a paper that its author shares openly, before any journal |

## Check it yourself

Everything is open. You need [uv](https://docs.astral.sh/uv/), and LaTeX if you want to build the paper.

```bash
git clone https://github.com/mradityaraj22/drift-limit
cd drift-limit
uv sync
uv run python scripts/reproduce.py
```

This runs every test, repeats every experiment, rebuilds every number and compares it with mine. It takes about 20 minutes.

| Where | What |
| --- | --- |
| [The paper](/papers/001-the-drift-limit.pdf) | 15 pages, with all proofs. DOI: [10.5281/zenodo.25796771](https://doi.org/10.5281/zenodo.25796771) |
| [ASSUMPTIONS.md](https://github.com/mradityaraj22/drift-limit/blob/main/ASSUMPTIONS.md) | the rules and pass marks, written before the results |
| [RESEARCH_LOG.md](https://github.com/mradityaraj22/drift-limit/blob/main/RESEARCH_LOG.md) | what failed, day by day |
| [DEFENCE.md](https://github.com/mradityaraj22/drift-limit/blob/main/DEFENCE.md) | more hard questions |

If you find a mistake, please [tell me on GitHub](https://github.com/mradityaraj22/drift-limit/issues). I will put it in the log.

### How to cite the paper

Raj, A. (2026). *The Drift Limit: How accurately can a changing quantum computer be measured, however many shots are taken?* Preprint. Zenodo. [doi:10.5281/zenodo.25796771](https://doi.org/10.5281/zenodo.25796771)

## Sources

- T. Proctor and others, *Detecting and tracking drift in quantum information processors*, Nature Communications 11, 5396 (2020). [Paper](https://doi.org/10.1038/s41467-020-19074-4). [Data](https://doi.org/10.5281/zenodo.4033077), licence CC BY 4.0. I kept only some of the circuits and changed the format.
- A. Juditsky and A. Nemirovski, *Nonparametric estimation by convex programming*, Annals of Statistics 37 (2009). [Link](https://doi.org/10.1214/08-AOS654)
- O. Hart and C. Cîrstoiu, *Efficient estimation and verification of quantum properties by stopping early* (2026). [arXiv:2612.06471](https://arxiv.org/abs/2612.06471)
- W. Hoeffding, *Probability inequalities for sums of bounded random variables*, JASA 58 (1963). [Link](https://doi.org/10.1080/01621459.1963.10500830)
- K. Azuma, *Weighted sums of certain dependent random variables*, Tohoku Mathematical Journal 19 (1967). [Link](https://doi.org/10.2748/tmj/1178243286)
- D. W. Allan, *Statistics of atomic frequency standards*, Proceedings of the IEEE 54 (1966). [Link](https://doi.org/10.1109/PROC.1966.4634)
- D. Blackwell, *Equivalent comparisons of experiments*, Annals of Mathematical Statistics 24 (1953). [Link](https://doi.org/10.1214/aoms/1177729032)

The paper has the full list. This is an independent student project. The University of Edinburgh, where I study, has not reviewed, funded or endorsed it.
