/**
 * Answers to the questions she asks with "Ask a question".
 * Her questions reach the parent's sheet; answers are written here and arrive with the next app update.
 * Key = the question's id (from the sheet). Use our usual text format: **bold**, $maths$, "- " bullet lines.
 * Never put her name or other personal details here: this file is public.
 */
export const ANSWERS: Record<string, string> = {
  // 26 Dec — the "-" in "तीन-चार" (पाठ ८)
  '1798281647298': 'Good question! The short line in **तीन-चार** is called **संयोगचिन्ह** ( - ).\n- संयोग = joining. It **joins two words** into one idea.\n- उदा., तीन-चार (three or four), आई-वडील, काना-मात्रा, मिळून-मिसळून\n- Don’t mix it up with **अपसरणचिन्ह** ( — ), the LONG line. That one is used to explain something, or when a thought breaks off.\n- Remember: **short line joins (संयोग), long line breaks (अपसरण).**',
  // 30 Dec — maths 11.2, "x = −4 is a horizontal line" (A&R)
  '1798628284487': 'The answer is **(D): A is false, R is true.**\n- **R is true:** every point on the line $x = -4$ has x-coordinate $-4$, e.g. $(-4, 0)$, $(-4, 2)$, $(-4, -3)$.\n- Plot those points: they sit one **above** another, so the line goes **straight up and down**. It is a **vertical** line, not horizontal. So **A is false.**\n- Easy way to remember: **x = a number → vertical** (like the y-axis). **y = a number → horizontal** (like the x-axis).\n- When A is false and R is true, the answer is always **(D)**.',
};
