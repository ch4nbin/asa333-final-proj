# Story Outline & Research Notes

Rough planning doc. Everything here needs to be checked against real sources
(USCIS, State Department, university international student offices) and cited.

## Themes we want the player to feel

- The process is long, confusing, and full of waiting
- It costs a lot of money, and money opens doors that others don't get
- Outcomes depend on things outside the family's control (country of birth, caps, lotteries, employer decisions)
- The kids' experiences differ based on where they were born

## Chanbin's family (South Korea)

Dad → PhD in theology. All four family members born in South Korea; sons are 3 and 1.

Topics to research:
- Student visa for Dad and dependent visas for Mom and kids — fees, interview, proof of funds
- What dependents can and can't do (e.g. can Mom work?)
- Funding: scholarships, church sponsorship, savings
- Childcare/healthcare costs for two toddlers
- After graduation: options to stay, or pressure to leave

Possible branches:
- Funding source → proof-of-funds stress at the interview
- Mom's situation while Dad studies
- After the PhD: stay vs. return

## Jaden's family (India)

Dad employed, switching from electronics to software engineering, supporting extended family in India.
Mom not employed. Jaden and his younger brother were both born in Los Angeles (U.S. citizens). The family moved to Seattle after Jaden turned 8.

Topics to research:
- Dad's and Mom's immigration status — work visa? what happens when changing jobs/careers?
- Green card backlog for people born in India
- Mom's ability to work as a dependent
- Mixed-status family: citizen kids, non-citizen parents
- Cost of supporting relatives abroad while paying U.S. cost of living

Possible branches:
- How Dad retrains (course vs. self-taught vs. degree)
- Finding an employer willing to sponsor
- Layoff → deadline to find a new job
- Sending money home vs. saving

## Money system

- Each family starts with savings; choices cost (or earn) money
- Some options only appear if you can afford them (e.g. hiring a lawyer)
- Running out of money could force an ending

## Required numbers

Run `node tools/analyze-story.mjs` to get total choices, distinct endings, and
distinct paths for each family.

## Art direction (3D picture book)

Options to decide on:
- CSS 3D page turns + illustrated 2D art (simplest)
- Pre-rendered 3D scenes (e.g. made in Blender or with an image tool) used as page art
- Real-time 3D with a library like Three.js (most work)
