# Sugeeth Jayaraj S A — Blog (6 posts)

## AmazeCC: My Journey with UniCC
*Date: 2026-06-02 · 7 min read · Tags: tech, app, college · URL: https://sugeeth.dev/blog/amaze-cc*

> How I forked UniCC and built a comprehensive VTU companion app.

AmazeCC

Hello guys,

Once in a lifetime, I think people get the opportunity to make things for the better. That's what one of my seniors did when he built UniCC (btw great respect for you Arya anna)

UniCC is an app that shows data from your VTOP in a clean and simple way.

Here I was during the summer holidays, and I thought the UniCC app was UI-wise didn't adapt to Desktop and mobile app guidelines a bit. I'm pretty new to WebDev. So I created a fork of the repo, and I started working on making it better. I used Antigravity a lot to help refine a few of the elements (and port features from other apps over coz I'm like new to WebDev) but I tried my best to make it look great for desktop and Android.

I put a pull request and asked anna to review, he said that he developed UniCC to achieve one-click access to the most important features in his life. Thus, he mentioned that he wouldn't be like accepting any UI changes for now, but he suggested that I could put it up as my own fork/app and develop it.

Link to my app: https://amaze-cc.vercel.app

So from June 2 till now, I've been working to make AmazeCC one of the best experiences possible for iOS, Android, and Desktop.

Features apart from UniCC:

Brand new sidebar for the Desktop and Tablet modes, collapsible

All new Profile Page with new settings to switch between Dayscholar and Hosteller, hide persistent UI cards on screens other than the main screen.

For Dayscholars, a bus feature has been implemented that allows you to search for buses along the route. And the app automatically calculates your attendance percentage against the 85% FFCS requirement instead of 75% main attendance requirement, available with a toggle in the profile section.

Custom name yourself

Share your timetable with friends, get timetables from friends, and put friends in group. When you click on the groups card, you see which group of friends are free as per timetable. For certain friends, you can click eye icon and you will be able to see a new common timetable option in the dashboard (attendance page) where you can view common schedules for your besties. - (Built from a clone of the VIT Verse app)

FFCSonTheGo -> feature imported: Helps you to set multiple timetables during FFCS when you upload the excel sheet provided by HOD, formated as per guidelines given (around FFCS time)

OD Hours - Now if anyone puts an OD by mistake in your name, it will show how many OD hours are Wasted : where present status is overridden by OD (accidental scenario). The OD hours panel has also been reworked with calendar, list views and heatmap of ODs used.

Attendance page revamped: The Attendance page has been revamped with attendance predictor (from UniCC) as well as list of attended classes that can be viewed in calendar, list and heatmap view. You can filter through which classes you have attended or missed, and you see whether you have gotten notes from your friends for that class. If yes, then click on notes button. It will show you a count of how many classes you have missed notes for.

The same attendance log revamp is also available overall for all classes under the clipboard button (i.e. tracker option) with all three views.

Question Bank Archive created with Papers tab as well as extracted questions tab, that way you don't have to browse through PDFs to get the questions. Crowdsourced by extracting questions from the QP with AI, and is admin supervised.

Academic Performance page (under Exams -> Grades option): Has Overview of your performance over time, with Spiderweb and line chart analysis; along with grades history and grade ranges, and a dedicated curriculum page.

Exam schedules has been turned into a card view format: making it easier for mobile view.

Marks Page revamp: For ACE curriculum students, the embedded theory and lab is unified into one single card. The marks page now has predictor features such as maximum attainable marks (based on lost weightage points), predicted total percentage of marks (based on your current performance). And it also has a beta grade prediction feature that calculates avg and SD for all of the assignments in your class, and presents in which grade band you lie for each assignment and test. It also has overall beta grade prediction, where the app predicts your grade using currently available data, and shows what is the maximum possible grade you can achieve, and how many marks are required to achieve your target grade, if you set one.

Features not yet implemented but config present:

Push Notifications

Features that will never be implemented:

Faculty Review: This is one of the features that got flagged and stricken down, and took down one of the most popular apps along with it. (Fare-thee-well, VIT Verse, one of the greatest OG third-party VTOP app)

How can I trust you with the grades prediction data? I don't want it to be misused.

The grades prediction feature is powered by Welford's Algorithm, which takes your marks, and processes them to calculate your standard deviation and mean. It then does not store your marks data and discards it. This is borrowed from UniCC, but upgraded to make it more effective. This implementation allows you to see your continuous grade statistics throughout the semester, thus allowing you to better target your grade and attain it. The entire app is open source, and you can use ChatGPT or claude to prompt and ask whether the app works as per the code written in the repo. Vercel pulls directly from this repo.

It depends on the honour system. By nature, the API trusts what data your app gives, i.e. what the user gives. This is the best possible way that I know of, to implement this feature. If you all have any better suggestions, please do give me.

By nature, grades prediction can only work if we have multiple data points that are processed. For the processing to happen securely and to ensure that no data conflict arises while creating statistics.

API:

I use a dual API approach. I retain the original UniCC API for the login and everything else (why break something that already works well?), while using my own API for storing Question Bank, dynamic Bus data, and upgraded experimental Grade prediction metrics.

Why call it AmazeCC, and why retain the original logo for now?

I call it AmazeCC, as I brand all of my apps or creations which were heavily AI-driven with the term "Amaze", as it's meant to be bleeding edge and explore stuff. I retain the original logo for now, as it my way of paying tribute to Arya anna.

Future Plans:

I plan to create an AmazeCC community that will maintain this app and upgrade it long after I've left college, and will be provided with the technical know-how and tools to do so, along with non-technical maintainers for the project.

This post is not AI generated. I typed it out fully on my own.

If you've got any features or suggestions or bugs found, feel free to reach out. And please remember, it's a hobbyist project: there will be mistakes and flaws - please report them and I will take my best effort to fix it, if possible given my constraints.












### Screenshots

![AmazeCC Screenshot](/images/5c923812a7c56cc9221a9b5b44976cb995a9da28.jpg)

![AmazeCC Screenshot](/images/c20bbdcf173c17428c741184953348aaab33bf9e.png)

![AmazeCC Screenshot](/images/3ef55911210211829053bb8acd17a476a098f4e2.jpg)

![AmazeCC Screenshot](/images/d71dc867d76929ff42fc48f50a82fd36427694fd.jpg)

![AmazeCC Screenshot](/images/794d1aa4bd0e0b7ccbf61f880ae226c271275352.jpg)

![AmazeCC Screenshot](/images/b6e3e0b76bde24ed31511999bd84b4f9fb32b491.jpg)

![AmazeCC Screenshot](/images/1485522b65989f3cf439cec390ad106e06e34323.jpg)

![AmazeCC Screenshot](/images/9febb39feba7d87ef5425f370e835cf829a48c90.jpg)

![AmazeCC Screenshot](/images/303fe811282042c06a191f86a7f724eb92060c18.jpg)

![AmazeCC Screenshot](/images/358aafa4e6ba48340fec97d933e8f5c7d21f359f.jpg)

![AmazeCC Screenshot](/images/7ba31625f9698b21fee1236ced681219414c9c5c.png)

![AmazeCC Screenshot](/images/47823d1b66e1e32d53113bc3c24f1ea15dca55c7.png)

![AmazeCC Screenshot](/images/c20bbdcf173c17428c741184953348aaab33bf9e.png)

![AmazeCC Screenshot](/images/8dfe959da1e7099752a963d29643271e770dfe6a.jpg)

![AmazeCC Screenshot](/images/f3c2bef804abf7132f04eaf64c650e5f0a347865.jpg)

![AmazeCC Screenshot](/images/fa9be975fbae39c30ed294be7252de586474583d.jpg)

![AmazeCC Screenshot](/images/6080c8307647c323a612a865366606b091f4a91f.jpg)

![AmazeCC Screenshot](/images/c83d611ec992440e035189233aa7aeed0852e25c.png)

![AmazeCC Screenshot](/images/20cd6e4bef771448a3fcd8d828dcf610504792dd.jpg)

![AmazeCC Screenshot](/images/e832b1ed62753b96fef02f6f570d9c710d1e0ff0.jpg)

![AmazeCC Screenshot](/images/92472cf52e81d540e51fb23eb82ef0f8c672c3db.jpg)

![AmazeCC Screenshot](/images/99b280a6e17811da59b0a4f6158570b9c1fec181.png)

---

## My Lady Jane: The Ultimate Young Adult Fictional Novel - A Book Review
*Date: 2026-04-10 · 4 min read · Tags: review, book, fiction · URL: https://sugeeth.dev/blog/my-lady-jane*

> A deep dive into the coming-of-the-age alternate history novel 'My Lady Jane' by Cynthia Hand, Brodi Ashton and Jodi Meadows.

## Bibliographical Information

Hand, Cynthia; Ashton, Brodi; Meadows, Jodi. *My Lady Jane*.
First published by HarperTeen of HarperCollins Publishers
Year of Publication: 2016
Genre: Historical Fantasy and Young Adult Fiction
Language: English
Number of Pages: Approximately 491 pages

## Introduction

*My Lady Jane* is coming-of-the-age novel by Cynthia Hand, Brodi Ashton and Jodi Meadows that takes the reader down the lane of an alternate history of 16th century England, where magic thrived and discord between ordinary humans called the Verities and the Edians formed the bedrock of the entire story. It explores the lives of mere teens and young adults belonging to the ruling class of England, exploring the world while politics endanger the trajectory of the kingdom. I personally chose to take this story up because it deeply resonated with me about the tumultuous choices that young adults make every day.

## Brief Summary

The story revolves around two cousins; King Edward and Lady Jane; whose lives were set into turmoil by the evil mastermind duke Lord Dudley in his desire to usurp the throne by the means of a proxy and a twisted succession plan. While Lord Dudley tried to carry out his plans, on the other side of the coin, England laced with tension as divided groups fought amongst themselves to claw power and superiority. One such longstanding tension is the conflicts between the Verity and the Edians. Edians are humans who can turn into animals, and were clearly hated by the verity.

At the start of the story, it was revealed that the King Edward was sick due to the affliction, and might die soon. In an act of careful calculation and at the persuasion of his counsel Lord Dudley, King Edward chooses to make his cousin Lady Jane marry Gifford Dudley and transfer the crown to her after his death; to keep the Edians and the Verities safe. As Lady Jane was forced to marry Gifford at her protest, King Edward led her up the aisle. Gifford, however, turned out to be an Edian who was forced to spend the daytime as a horse.

As political conspiracies develop within the royal court, King Edward was forced to flee after he discovered that he was being poisoned. Jane was forced to take up the mantle of Queen under the presumption that Edward was dead. Throughout the story, the characters face turmoil and deadly decisions at every turn, forcing them to rise to occasion and make the right choices to ultimately restore political stability in the kingdom and ensure the kingdom remains safe for the Verities. At the same time, help from the most unexpected places like the French, the proverbial Edian "Pack" and a good dash of loyalty helped the story reach the ending that it deserved.

## Thematic and Conceptual Analysis

*My Lady Jane* deals with the interesting theme of "*growing up*". In today's modern world, most children have the benefit of enjoying modern amenities and could afford to experience childhood to best of their abilities. However, other children are forced to grow up due to traumatic experience. In the story, the most important theme, that is subtly weaved into the fabric of the story, is the fact that people can develop into skillful individuals when the occasion calls for it. Lady Jane, for example, a bookworm who was uninterested in people evolved into a person capable of making difficult decisions and stand up for the right reasons. The King Edward, realizes through the entire experience that though the throne was thrust upon him by the virtue of tradition and bloodline, that the throne deserves a person who is much more capable of making the right decisions, handing over the throne to his sister Queen Elizabeth I in the end. Gifford, who was irresponsible in his formative years and unable to control his Edian transformation, enables himself via his love for his wife to control his transformation as well as learn skills and express loyalty for the betterment of the kingdom.

---

## Dakshina Chitra: The Tapestry of South India
*Date: 2026-03-03 · 2 min read · Tags: travel, culture, history · URL: https://sugeeth.dev/blog/dakshina-chitra*

> Exploring Dakshina Chitra, the Living Museum that brings the rich history and traditions of South India to the modern world.

Dakshina Chitra calls itself the "Living Museum", which is intriguing to think about it, but it masks a far deeper meaning under the guise of a simple phrase.

Think of it this way. Our cities develop over time, our villages turn into towns. Over the course of history, humans have always searched for sophistication and modernization. In the process, we tend to leave old traditions.

Dakshina Chithra aims to resolve that by looking to the past for inspiration to rebuild history and explain it to the modern world. It was established by the Madras Craft Foundation to retain association with history.

The living museum exhibits its artifacts not behind a glass wall, but a living and breathing heritage space; filled with recreations of old houses, temples, sculptures as well as the entire space.

The guiding philosophy of DakshinaChitra is simple yet powerful. It aims to preserve traditional architecture and crafts, educate future generations about cultural heritage; while providing artisans with a platform to sustain their livelihoods and creating an interactive cultural learning environment.

The heritage sites contain relics and recreated spaces from Tamil Nadu, Kerela, Karnataka, and Andhra Pradesh.

As a visitor, we can go through the chettinad, bramin and other houses of people living to different social classes; to explore the difference between the different and varied walks of life that co-existed in the time period. Some houses also contain mini-exhibitions of histories that explore through the various ages of the development of the culture, as well as ancient artifacts that our ancestors used in their daily lives.

Dakshina Chitra is also known for it's live craft demonstrations and shopping centres to give artisans a good shot at a decent livelihood, while also keeping culture and tradition alive. These include pottery and terracotta sculptures; which showcases skill while handling clay; and the careful considerations required to sculpt beautiful objects.

It also includes kamalkari painting, tanjore painting, and palm leaf craft. The place also presents shows at set times; which include stories showcaing the rich tapestry, folk dances and workshops to help the young generation experience the rich history and tradition.

By preserving both **tangible heritage** and **intangible heritage**, Dakshina Chitra contributes significantly to the cultural continuity of South India. It retains the pride while showcasing the rich cultural heritage of South India.

---

## Sugeeth's Sustainable Development Project
*Date: 2024-02-01 · 3 min read · Tags: essay, sustainability, environment · URL: https://sugeeth.dev/blog/sustainable-development*

> A comprehensive overview of sustainable development, its history, goals, and pillars.

## What is Sustainable Development?

Sustainable development is the practice of using resources to meet our present needs without compromising the ability of future generations to meet theirs. As defined by the Brundtland Commission (1987):

> "Sustainable development is development that meets the needs of the present without compromising the ability of future generations to meet their own needs."

## Why Do We Need It?

- **Declining air quality** — industrial emissions and vehicle pollution are at critical levels in many cities
- **Climate change** — rising global temperatures, extreme weather, and melting ice caps
- **Ecological imbalance** — deforestation, loss of biodiversity, and ocean acidification

Without sustainable practices, the very systems that support life on Earth are at risk.

## A Brief History

| Year | Milestone |
|---|---|
| 17th–18th century | Early ideas (John Evelyn, Hans Carl von Carlowitz) |
| 1972 | Club of Rome publishes *Limits to Growth* |
| 1980 | IUCN World Conservation Strategy |
| 1987 | Brundtland Commission Report |
| 1992 | Rio Earth Summit — Earth Charter, Agenda 21 |
| 2000s | Kyoto Protocol, Millennium Development Goals |
| 2015 | **Sustainable Development Goals (SDGs)** adopted |

## The 17 Sustainable Development Goals

The SDGs are a universal call to action end poverty, protect the planet, and ensure peace and prosperity by 2030:

1. No Poverty
2. Zero Hunger
3. Good Health and Well-being
4. Quality Education
5. Gender Equality
6. Clean Water and Sanitation
7. Affordable and Clean Energy
8. Decent Work and Economic Growth
9. Industry, Innovation and Infrastructure
10. Reduced Inequality
11. Sustainable Cities and Communities
12. Responsible Consumption and Production
13. Climate Action
14. Life Below Water
15. Life on Land
16. Peace, Justice and Strong Institutions
17. Partnerships for the Goals

## The Three Pillars of Sustainability

### Environmental Sustainability
Using resources at a rate that nature can replenish them. Focus on degradation, equilibrium, and renewal.

### Economic Sustainability
Moving beyond GDP as the sole measure of success. Edward Barbier (1987) argued for an economy that improves quality of life without depleting natural capital.

### Socio-political Sustainability
The World Bank (1999) linked genuine savings rates to long-term social stability. The IPCC Sixth Assessment Report (2022) reinforced that social equity and environmental policy are inseparable.

## Sustainable Cities

Urban planning with green spaces, solar-powered buildings, efficient public transport, and smart infrastructure. Cities consume over two-thirds of the world's energy and emit 70% of CO₂ — making urban sustainability critical.

## Education for Sustainable Development (ESD)

ESD, as defined by the UN and embedded in SDG Target 12.8, aims to equip learners with the knowledge, skills, values, and attitudes needed to create a more sustainable world. It's not just about teaching facts — it's about changing how we think.

---

The path to sustainability is long, but every step counts. Whether it's reducing waste, choosing renewable energy, or simply staying informed, individual actions add up to global change.

---

## The Stages of Windows Destruction
*Date: 2024-01-15 · 3 min read · Tags: tech, humor, windows · URL: https://sugeeth.dev/blog/windows-destruction*

> A humorous 11-stage journey of a Windows installation slowly falling apart.

Every Windows user knows the feeling. One day your PC is running fine. The next... it begins.

Here is the slow, inevitable descent into chaos, as observed over years of Windows tinkering.

## Stage 1 — No Wallpaper

It starts innocently. You boot up and your desktop wallpaper is gone, replaced by a solid black (or accent-colour) void. You shrug and set it again. It comes back. For now.

## Stage 2 — Taskbar Disappears

The wallpaper holds, but now the taskbar refuses to show up. Sometimes it hides automatically. Sometimes it's just... gone. `CTRL+SHIFT+ESC` still works, so you launch everything from Task Manager like a caveman.

## Stage 3 — Aero Turns Basic

The transparency effects vanish. No more glass-like taskbar. No more blur. Windows looks flat, lifeless — like you've travelled back to 2004.

## Stage 4 — CTRL+ALT+DEL Won't Load

You press the sacred three-finger salute and nothing happens. Or it takes 45 seconds. Your heart rate increases.

## Stage 5 — Windows 7 / Classic Theme

Windows gives up on modernity entirely. You're now running what looks like Windows 7 Basic, or worse — the Windows Classic theme from the XP/2000 era. Grey square buttons. No gradients. This is your life now.

## Stage 6 — Windows 95 Theme

Somehow, it gets worse. The UI regresses past XP, past 2000, straight to Windows 95. Start menu is a popup. Title bars are grey blocks. You half expect Oregon Trail to be installed.

## Stage 7 — Empty Windows

You open File Explorer and get... nothing. No drives. No folders. Just an empty white box. The files still exist — you just can't reach them through normal means.

## Stage 8 — No Windows at All

Explorer.exe crashes on startup and stays down. You're staring at a wallpaper with no way to interact. You become a command-line warrior out of necessity.

## Stage 9 — Cursor Disappears

The mouse pointer vanishes. You navigate entirely by keyboard, guessing where buttons are. `TAB`, `ENTER`, `ALT+F4`. Muscle memory is your only friend.

## Stage 10 — Windows 3.1 Theme

The UI, if you can call it that, now resembles Windows 3.1. Program Manager. No taskbar. No start menu. You've regressed three decades in a matter of weeks.

## Stage 11 — CMD Prompt Only

No more graphical shell. Just a blinking cursor on a black screen. `C:\>`

You have reached the end. Format and reinstall.

---

> No system is immune. The question is not *if* Windows will decay, but *when* — and how many stages you'll endure before throwing in the towel.

---

## My experience with the CBSE Heritage India Quiz
*Date: 2022-11-20 · 2 min read · Tags: school, quiz, heritage · URL: https://sugeeth.dev/blog/cbse-heritage-quiz*

> A summary of my experience participating in the prestigious CBSE Heritage India Quiz.

First and foremost, I am an Indian. I am proud to be a part of my family, school and country. So, what else can I do other than joyfully participate in a quiz on India's Heritage?

For those who haven't guessed yet, I participated in the CBSE Heritage India Quiz along with Sunay and Manav, my teammates.

Launched in 2001, the CBSE Heritage India Quiz is an annual quiz conducted by the CBSE to test students' knowledge of Indian Culture and Heritage.

This year, I (Sugeeth), Sunay (Class 11), and Manav (Class 9) represented our school in the quiz.

The theme for this year's quiz is "Azadi ka Amrit Mahotsav" (celebrating India's 75th Independence day), encompassing various aspects of our history and culture. Each school should send a team of three students, who will participate and represent the school for this quiz.

This quiz consists of three rounds. In the first round, the team has to attend an online test. The top 30 schools in each region will qualify for the next round. The second round will be a contest between these 30 teams. Only one of the teams will qualify from the region for the final round. The final round will consist of one team from each region. These teams will compete against each other in two phases, telecasted online. The winning team will get a cash prize of ₹1,25,000.

On 15/11/22, the first round went online! We had to download a PDF, which contained the questions for the exam. The participants had to choose the correct answers in the PDF and upload the PDF to CBSE within an hour of the start time.

Each question was picture-based and included questions from Indian Independence, Literature, Pre-Mughal history, Geography, Religion, Movies and GK. Some of them were puzzles, while others were case-based! Overall, we had to carefully answer the questions, which took us a lot of time! The 60 questions were jam-packed with information, and my team read over each question multiple times before answering.

The questions had a few clues with a picture, with which we had to select the correct answer from the four options given.

In the end, the quiz was fun and gave us many insights into Indian History and Culture. I thank the principal, the school management, the teachers and, of course, my team for giving me such an opportunity to learn more about India.

---
