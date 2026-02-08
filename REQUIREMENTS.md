# Coffee Personality Quiz - Requirements

## Overview
A personality quiz that recommends a coffee drink based on user answers.

---

## Personality → Coffee Pairings

| Personality | Coffee | Tagline | Image |
|-------------|--------|---------|-------|
| Bold Adventurer | Double Espresso | "You live for intensity" | `/public/espresso.jpg` |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" | `/public/caramel-latte.jpg` |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" | `/public/red-eye.jpg` |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" | `/public/mocha.jpg` |

---

## Result Display
**Single recommendation** - Show only the top personality match with its coffee recommendation.

Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

---

## Visual Style
**Warm & Cozy** (Style 4)
- Earth tones (browns, creams, warm neutrals)
- Soft gradients and rounded corners
- Serif headings (Lora) + clean body text (Source Sans Pro)
- Coffee shop vibes - inviting and comfortable
- Progress dots to show quiz progression

---

## Visual Elements
- **Images:** Yes - coffee photos for each result
- **Icons:** Yes - emoji icons next to each answer option

---

## Quiz Questions

### Question 1: Pop Culture
🎬 **Which Netflix binge sounds most appealing?**
- 🔥 Intense thriller that keeps you on edge → *Bold Adventurer*
- 🍰 Cozy baking show with happy endings → *Sweet Enthusiast*
- 🌙 Weird documentary at 3am → *Night Owl*
- 🛋️ Comfort rewatch of your favorite show → *Indulgent Treat*

### Question 2: Lifestyle
🌅 **It's Saturday morning. What's your first move?**
- 🏃 Already out the door for an adventure → *Bold Adventurer*
- 🥞 Making fancy pancakes with all the toppings → *Sweet Enthusiast*
- 😴 What morning? I just went to bed → *Night Owl*
- 🍫 Breakfast in bed, no rush → *Indulgent Treat*

### Question 3: Abstract
🎨 **Pick a superpower:**
- ⚡ Super speed - life's too short to wait → *Bold Adventurer*
- 💕 Make anyone smile instantly → *Sweet Enthusiast*
- 👁️ Night vision - own the darkness → *Night Owl*
- ✨ Summon any food instantly → *Indulgent Treat*

### Question 4: Pop Culture
🧙 **Pick a fictional mentor:**
- 🦁 Indiana Jones - adventure awaits → *Bold Adventurer*
- 🧁 Mrs. Weasley - warm and nurturing → *Sweet Enthusiast*
- 🦇 Batman - creature of the night → *Night Owl*
- 🍫 Willy Wonka - life is a treat → *Indulgent Treat*

### Question 5: Lifestyle
✈️ **Your ideal vacation:**
- 🏔️ Extreme sports and adrenaline → *Bold Adventurer*
- 🏖️ All-inclusive resort with cocktails → *Sweet Enthusiast*
- 🌃 City nightlife and late dinners → *Night Owl*
- 🛁 Spa retreat with room service → *Indulgent Treat*

### Question 6: Abstract
🎁 **Someone gives you a mystery box. You hope it contains:**
- 🗺️ Tickets to somewhere you've never been → *Bold Adventurer*
- 💝 Thoughtful handmade gift → *Sweet Enthusiast*
- 🔮 Something weird and unexplainable → *Night Owl*
- 🎂 Your favorite dessert → *Indulgent Treat*

---

## Logic
1. Each answer adds +1 to its mapped personality
2. After all questions, tally scores
3. Display the personality with the highest score
4. If tie, pick the first one encountered

---

## Tech Stack
- Next.js (React framework)
- JavaScript
- Tailwind CSS or inline styles matching Warm & Cozy theme
