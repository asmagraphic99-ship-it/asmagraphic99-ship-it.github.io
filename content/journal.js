/* =========================================================================
   JOURNAL — blog articles.

   To publish a new article:
   1. Copy one article object below and paste it at the TOP of the list
      (newest first).
   2. Change the slug (lowercase, hyphens, no spaces) — it becomes the link:
      #/journal/your-slug
   3. Write the body between the backticks ` ` using simple Markdown:
        ## Heading            → section heading
        **bold**  *italic*    → emphasis
        - item                → bullet list
        > quote               → pull quote
        [text](https://…)     → link
        ![caption](assets/journal/your-image.webp) → image
      Leave a blank line between paragraphs.
   4. Optional cover image: put it in assets/journal/ and set cover: "assets/journal/name.webp".
      Without a cover, the site draws a typographic cover for you.
   5. Reading time is calculated automatically.
   6. draft: true shows a "Sample draft" label. Set it to false when the
      article is yours and ready.

   The three articles below are SAMPLE DRAFTS written to show the layout.
   Rewrite them in your own words or delete them before you launch.
   ========================================================================= */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.journal = [
  {
    slug: "a-logo-is-not-an-identity",
    draft: true,
    date: "2026-10-20",
    category: { en: "Visual identity", ar: "الهوية البصرية" },
    title: { en: "A logo is not an identity", ar: "اللوجو ليس هوية" },
    excerpt: {
      en: "Why the system around a mark matters more than the mark itself.",
      ar: "لماذا النظام حول اللوجو أهم من اللوجو نفسه.",
    },
    cover: "",
    coverGlyph: "ه",
    body: {
      en: `Clients often ask for "a logo". What they usually need is for the brand to look like itself wherever it shows up.

## The mark is the smallest part

A logo is one decision. An identity is hundreds: which colour leads, how type behaves in Arabic and English, how photos are lit, where the logo sits on a story, what a sale post looks like next to an educational one.

- Colours with clear roles, not just a palette
- Typography that works in both scripts
- A grid that makes templates quick to produce
- Rules for imagery and tone

> If the system is right, a stranger should recognise the brand even with the logo covered.

## How I test it

Before presenting, I place the identity on the least glamorous touchpoints first: a price list, a sticker, an Instagram story with too much text. If it survives there, it will survive everywhere.`,
      ar: `كثير من العملاء يطلبون «لوجو»، لكن ما يحتاجونه فعلًا هو أن تظهر العلامة بشخصيتها نفسها أينما ظهرت.

## اللوجو أصغر جزء

اللوجو قرار واحد، أما الهوية فمئات القرارات: أي لون يقود، وكيف يتصرف الخط بالعربية والإنجليزية، وكيف تُضاء الصور، وأين يوضع اللوجو في الستوري، وكيف يبدو منشور العرض بجانب منشور توعوي.

- ألوان لكل لون منها دور واضح، لا مجرد لوحة ألوان
- خطوط تعمل باللغتين
- شبكة تصميم تجعل إعداد القوالب سريعًا
- قواعد للصور ونبرة الكلام

> إذا كان النظام صحيحًا، يستطيع أي شخص التعرف على العلامة حتى لو كان اللوجو مغطى.

## كيف أختبرها

قبل العرض، أضع الهوية على أقل نقاط التواصل بريقًا: قائمة أسعار، وملصق، وستوري مليئة بالكلام. إذا نجحت هناك، ستنجح في أي مكان.`,
    },
  },
  {
    slug: "designing-arabic-and-latin-together",
    draft: true,
    date: "2026-10-12",
    category: { en: "Typography", ar: "التايبوغرافي" },
    title: { en: "Designing Arabic and Latin side by side", ar: "تصميم العربي واللاتيني جنبًا إلى جنب" },
    excerpt: {
      en: "Bilingual brands need two scripts that feel like one voice.",
      ar: "العلامة التي تتحدث لغتين تحتاج خطين بصوت واحد.",
    },
    cover: "",
    coverGlyph: "Aa",
    body: {
      en: `Most brands in the Gulf speak two languages. The mistake is choosing an English typeface first and finding an Arabic one that "matches" later.

## Start from shared qualities

Instead of matching shapes, match qualities: contrast, weight, width and rhythm. A high-contrast Latin serif and a high-contrast Naskh can feel related even though no letter looks alike.

## Practical rules

- Set Arabic slightly larger; it reads smaller than Latin at the same size
- Give Arabic more line height for its dots and descenders
- Never stretch Arabic with fake kashida; use the font's built-in kashida
- Check the numbers: Arabic-Indic (١٢٣) or Western (123), and stick to one

> Two scripts, one voice.`,
      ar: `معظم العلامات في الخليج تتحدث لغتين. والخطأ هو اختيار الخط الإنجليزي أولًا، ثم البحث عن خط عربي «يشبهه».

## ابدأ بالصفات المشتركة

بدل مطابقة الأشكال، طابق الصفات: التباين والوزن والعرض والإيقاع. خط لاتيني عالي التباين وخط نسخ عالي التباين قد يبدوان من عائلة واحدة، حتى لو لم يتشابه أي حرف فيهما.

## قواعد عملية

- كبّر الخط العربي قليلًا، لأن حجمه يبدو أصغر
- امنح العربية مسافة أكبر بين السطور من أجل النقاط والحروف النازلة
- لا تمدّ العربية بكشيدة مصطنعة، واستخدم كشيدة الخط نفسه
- راجع الأرقام: مشرقية (١٢٣) أم غربية (123)، والتزم بنوع واحد

> خطان، صوت واحد.`,
    },
  },
  {
    slug: "ai-in-my-creative-process",
    draft: true,
    date: "2026-10-02",
    category: { en: "Creative process", ar: "طريقة العمل" },
    title: { en: "Where AI fits in my creative process", ar: "أين يقع الذكاء الاصطناعي في عملي الإبداعي" },
    excerpt: {
      en: "Faster exploration, same responsibility for the final idea.",
      ar: "استكشاف أسرع، والمسؤولية عن الفكرة النهائية كما هي.",
    },
    cover: "",
    coverGlyph: "◐",
    body: {
      en: `AI tools have changed how fast I can see an idea. They haven't changed who is responsible for it.

## Where it helps

- Exploring moods and lighting before a shoot or render
- Generating background plates for campaign concepts
- Making quick variations to test with a client

## Where it doesn't

The brief, the concept, the typography and the final call stay with the designer. A generated image is a sketch until someone decides it works for the brand.

> The tool is fast. The taste has to be yours.`,
      ar: `غيّرت أدوات الذكاء الاصطناعي السرعة التي أرى بها الفكرة، لكنها لم تغيّر من المسؤول عنها.

## أين يساعد

- استكشاف الأجواء والإضاءة قبل التصوير أو الريندر
- إعداد خلفيات لأفكار الحملات
- إعداد نسخ سريعة للتجربة مع العميل

## وأين لا يساعد

يبقى البريف والفكرة والتايبوغرافي والحكم الأخير من مسؤولية المصمم. الصورة المولّدة مجرد اسكتش إلى أن يقرر شخص أنها مناسبة للعلامة.

> الأداة سريعة، لكن الذوق يجب أن يكون ذوقك.`,
    },
  },
];
