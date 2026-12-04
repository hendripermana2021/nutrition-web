import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const nutrients = [
  {
    name: 'Carbohydrates',
    type: 'Macronutrient; energy-yielding',
    role: 'An important energy source. Fiber, a type of carbohydrate, also supports bowel function and feeds some gut microbes.',
    examples: 'Rice, oats, corn, potatoes, beans, fruit',
    tone: 'carbs',
  },
  {
    name: 'Protein',
    type: 'Macronutrient; energy-yielding',
    role: 'Provides amino acids used to build and repair tissues and make enzymes, hormones, and other proteins.',
    examples: 'Tempeh, tofu, eggs, fish, chicken, beans',
    tone: 'protein',
  },
  {
    name: 'Fats',
    type: 'Macronutrient; energy-yielding',
    role: 'Supply energy, form cell membranes, help absorb vitamins A, D, E, and K, and provide essential fatty acids.',
    examples: 'Nuts, seeds, avocado, fish, cooking oils',
    tone: 'fats',
  },
  {
    name: 'Vitamins',
    type: 'Micronutrient; no energy',
    role: 'Help regulate many body processes. Different vitamins have different functions; they do not supply calories.',
    examples: 'Vitamin C in guava; folate in leafy greens and legumes',
    tone: 'vitamins',
  },
  {
    name: 'Minerals',
    type: 'Micronutrient; no energy',
    role: 'Inorganic elements with specific roles, such as calcium in bone structure and iron in oxygen transport.',
    examples: 'Calcium in dairy or fortified foods; iron in beans and meat',
    tone: 'minerals',
  },
  {
    name: 'Water',
    type: 'Macronutrient by amount; no energy',
    role: 'Supports fluid balance, transport, temperature regulation, and chemical reactions throughout the body.',
    examples: 'Drinking water and the water naturally present in foods',
    tone: 'water',
  },
]

const quizOptions = [
  { value: 'fat', label: 'Fat' },
  { value: 'protein', label: 'Protein' },
  { value: 'water', label: 'Water' },
]

const nutrientToneClasses: Record<string, string> = {
  carbs: 'bg-amber-100 text-amber-900',
  protein: 'bg-rose-100 text-rose-900',
  fats: 'bg-orange-100 text-orange-900',
  vitamins: 'bg-emerald-100 text-emerald-900',
  minerals: 'bg-sky-100 text-sky-900',
  water: 'bg-blue-100 text-blue-900',
}

function NutritionProcessDiagram() {
  return (
    <figure className="my-5 space-y-3 overflow-hidden rounded-xl border bg-white p-3 sm:p-4">
      <div className="overflow-x-auto">
        <svg
          aria-labelledby="nutrition-diagram-title nutrition-diagram-description"
          className="mx-auto min-w-[700px] w-full"
          role="img"
          viewBox="0 0 900 250"
        >
          <title id="nutrition-diagram-title">From food to how the body uses nutrients</title>
          <desc id="nutrition-diagram-description">
            Food is digested into smaller components. Nutrients are absorbed, transported, and used or stored by the body. Some material is excreted.
          </desc>
          <defs>
            <marker id="nutrition-arrowhead" markerHeight="7" markerWidth="8" orient="auto" refX="7" refY="3.5">
              <path d="M0 0 7 3.5 0 7Z" fill="#879681" />
            </marker>
          </defs>
          <path d="M180 110H243M397 110H460M614 110H677" fill="none" markerEnd="url(#nutrition-arrowhead)" stroke="#a9b5a2" strokeDasharray="5 6" strokeWidth="2" />
          <g>
            <rect fill="#eef2eb" height="126" rx="18" width="154" x="25" y="46" />
            <circle cx="102" cy="85" fill="#dce6d7" r="22" />
            <path d="M102 97c-17-8-15-23-1-26 10 5 13 16 1 26Zm1 0c0-14 8-20 18-17 1 11-7 18-18 17Zm-1 0c-6-10-17-11-22-3 5 9 14 12 22 3Z" fill="#71866e" />
            <text fill="#414a40" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="102" y="134">Food &amp; drink</text>
            <text fill="#80877d" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="102" y="153">contain nutrients</text>
          </g>
          <g>
            <rect fill="#f7eee8" height="126" rx="18" width="154" x="243" y="46" />
            <circle cx="320" cy="85" fill="#f0ded1" r="22" />
            <path d="M311 78c4-8 15-8 19 0 2 5-2 8-3 13-1 4-2 7-6 7s-5-3-6-7c-1-5-6-8-4-13Z" fill="none" stroke="#ad8069" strokeLinecap="round" strokeWidth="2.5" />
            <path d="M315 76c-2-4-5-4-7-4m15 4c2-4 5-4 7-4" fill="none" stroke="#ad8069" strokeLinecap="round" strokeWidth="2" />
            <text fill="#51463e" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="320" y="134">Digestion</text>
            <text fill="#898078" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="320" y="153">breaks food down</text>
          </g>
          <g>
            <rect fill="#eaf0f4" height="126" rx="18" width="154" x="460" y="46" />
            <circle cx="537" cy="85" fill="#dce7ed" r="22" />
            <path d="M527 85h20m-10-10v20" fill="none" stroke="#6e899a" strokeLinecap="round" strokeWidth="3" />
            <circle cx="527" cy="85" fill="#fff" r="3" />
            <circle cx="547" cy="85" fill="#fff" r="3" />
            <circle cx="537" cy="75" fill="#fff" r="3" />
            <circle cx="537" cy="95" fill="#fff" r="3" />
            <text fill="#424d55" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="537" y="134">Absorption</text>
            <text fill="#7f8990" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="537" y="153">nutrients enter the body</text>
          </g>
          <g>
            <rect fill="#f6f0e2" height="126" rx="18" width="154" x="677" y="46" />
            <circle cx="754" cy="85" fill="#ece3ce" r="22" />
            <path d="M744 89c5-12 15-15 22-12-1 10-9 17-22 12Zm1 4h19" fill="none" stroke="#9a8353" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <text fill="#514a3d" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="754" y="134">Use or store</text>
            <text fill="#898274" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="754" y="153">body functions &amp; tissues</text>
          </g>
          <text fill="#7b8177" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="450" y="219">Most nutrient absorption occurs in the small intestine; unused material is eventually excreted.</text>
        </svg>
      </div>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        A simplified learning model: the body digests food, absorbs nutrients, then uses or stores them. It is not a meal plan or portion guide.
      </figcaption>
    </figure>
  )
}

function IntroductionToHumanNutrition() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)

  function resetQuiz() {
    setSelectedAnswer(null)
  }

  return (
    <article aria-labelledby="nutrition-lesson-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-emerald-100 text-[10px] font-bold tracking-wide text-emerald-900" variant="secondary"><Sparkles size={13} /> FOUNDATIONAL LESSON</Badge>
          <span><Clock3 size={14} /> 12–15 minutes</span>
          <span><BookOpen size={14} /> Core concept</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="nutrition-lesson-title">Introduction to Human Nutrition</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          Nutrition is the science of how food and its components interact with the body and with health.
          This lesson builds a foundation for studying nutrients, dietary patterns, and nutrition research.
        </p>
        <nav aria-label="Lesson sections" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-objectives">Learning goals</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-basics">Nutrition basics</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-nutrients">Six nutrient classes</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-journey">From food to body</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-diet-quality">Diet quality</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-knowledge-check">Knowledge check</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="nutrition-objectives" className="py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">START WITH THE BIG PICTURE</span>
              <h3 className="mt-1" id="nutrition-objectives">Learning goals</h3>
            </div>
          </div>
          <p className="mb-3">After this lesson, you should be able to:</p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Describe what human nutrition studies.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Name the six classes of nutrients and distinguish energy-yielding nutrients from those that do not provide energy.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Explain, at a high level, how food is digested, nutrients are absorbed, and the body uses them.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Recognize the principles of a healthy dietary pattern and why needs differ among people.</li>
          </ul>
        </section>

        <section aria-labelledby="nutrition-basics" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">02</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">THE FOUNDATIONS</span>
              <h3 className="mt-1" id="nutrition-basics">What is human nutrition?</h3>
            </div>
          </div>
          <p>
            <strong>Human nutrition</strong> examines the food people eat, the nutrients and other
            components food contains, and the processes by which the body digests, absorbs, transports,
            uses, and stores them. It also studies how eating patterns relate to growth, body functions,
            health, and disease across the life course.
          </p>
          <p>
            Nutrition is more than counting calories or labelling a food as “good” or “bad.” It connects
            biology with real lives: culture, personal preference, food availability, affordability,
            cooking practices, the food environment, and health all influence what people eat and what
            support they may need.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
            <Lightbulb className="mt-1 size-5 shrink-0 text-amber-700" />
            <p><strong>A useful distinction:</strong> Food is what we eat; nutrients are components of
              food that the body needs. A food contains a mixture of components, not just one nutrient.</p>
          </div>
        </section>

        <section aria-labelledby="nutrition-nutrients" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">03</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">WHAT FOOD PROVIDES</span>
              <h3 className="mt-1" id="nutrition-nutrients">The six classes of nutrients</h3>
            </div>
          </div>
          <p>
            Nutrition courses commonly group nutrients into six classes. “Macro” and “micro” describe
            the relative amounts generally needed; they do <strong>not</strong> rank importance. A
            common classification groups carbohydrate, protein, fat, and water as macronutrients
            because they are needed in larger amounts, while vitamins and minerals are micronutrients.
            A separate question is whether a nutrient provides usable energy: water does not.
          </p>

          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs leading-relaxed [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3">
              <thead className="bg-muted/70 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col">Nutrient</th>
                  <th scope="col">Main role in this introduction</th>
                  <th scope="col">Everyday food examples</th>
                </tr>
              </thead>
              <tbody className="[&_tr]:border-t [&_tr]:align-top [&_tbody_th]:font-medium">
                {nutrients.map((nutrient) => (
                  <tr key={nutrient.name}>
                    <th className="min-w-36" scope="row">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${nutrientToneClasses[nutrient.tone]}`}>{nutrient.name}</span>
                      <small className="mt-1 block font-normal text-muted-foreground">{nutrient.type}</small>
                    </th>
                    <td>{nutrient.role}</td>
                    <td>{nutrient.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Sparkles size={16} /></span>
            <div>
              <strong className="block text-sm">Energy is not the same as nutrient value</strong>
              <p>
                As a useful approximation, carbohydrate provides about 4 kcal per gram, protein about
                4 kcal/g, and fat about 9 kcal/g. These are general conversion factors, not a way to
                judge the overall quality of a food. Vitamins, minerals, and water provide no calories,
                but remain essential to normal body functions. Actual energy values on food labels may
                vary with the food and measurement conventions. On food labels, a dietary Calorie
                usually means a kilocalorie (kcal); 1 kcal is about 4.184 kilojoules (kJ).
              </p>
            </div>
          </aside>
        </section>

        <section aria-labelledby="nutrition-journey" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">04</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">FOOD MEETS PHYSIOLOGY</span>
              <h3 className="mt-1" id="nutrition-journey">From food to body function</h3>
            </div>
          </div>
          <p>
            Digestion uses mechanical processes and digestive secretions to make food components
            available for absorption. Many carbohydrates are broken into simple sugars; proteins into
            amino acids and smaller peptides; and fats into fatty acids and other components. Not every
            food component is digested in the same way.
          </p>
          <NutritionProcessDiagram />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">1</span><p><strong>Digest</strong> Food is broken into smaller components that can be processed.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">2</span><p><strong>Absorb</strong> Nutrients cross the intestinal lining into circulation; most nutrient absorption occurs in the small intestine.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">3</span><p><strong>Transport</strong> Blood and lymph carry absorbed components to tissues and organs.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">4</span><p><strong>Use or store</strong> Cells use nutrients for energy, structure, repair, and regulation; some are stored for later.</p></div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            The body also regulates digestion, storage, and excretion. The diagram is intentionally simplified;
            real metabolism involves many interacting pathways.
          </p>
        </section>

        <section aria-labelledby="nutrition-diet-quality" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">05</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LOOK BEYOND INDIVIDUAL FOODS</span>
              <h3 className="mt-1" id="nutrition-diet-quality">Diet quality and everyday context</h3>
            </div>
          </div>
          <p>
            A <strong>dietary pattern</strong> is the combination of foods and drinks a person usually
            consumes over time. Looking at the overall pattern gives a fuller picture than assessing
            one ingredient or one meal in isolation. The World Health Organization summarizes healthy
            dietary patterns using four principles:
          </p>
          <div className="my-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">01</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Adequacy</h4><p className="text-xs leading-relaxed">Provides the energy and nutrients needed to support health and help prevent deficiencies.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">02</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Balance</h4><p className="text-xs leading-relaxed">Balances energy intake with expenditure and includes a suitable balance of energy sources.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">03</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Moderation</h4><p className="text-xs leading-relaxed">Limits components that can be harmful when consumed in excess.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">04</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Diversity</h4><p className="text-xs leading-relaxed">Includes a variety of nutritious foods, within and across food groups.</p></article>
          </div>
          <div className="my-4 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
            <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
            <p><strong>Food safety matters too.</strong> Nutritious food also needs to be handled and
              stored safely to reduce the risk of microbial or chemical contamination.</p>
          </div>
          <p>
            <strong>Energy balance</strong> is the relationship between energy taken in from food and
            drinks and energy the body uses. It is one part of nutrition, not a complete measure of
            diet quality or nutritional status. Energy needs change with factors such as growth,
            activity, health, and life stage, so a general lesson cannot set an individual calorie target.
          </p>
          <Card className="my-5 border-emerald-100 bg-emerald-50/40 ring-0">
            <CardContent className="space-y-4 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800"><BookOpen size={17} /></span>
                <div><strong className="block text-sm">Concept example: a mixed meal</strong><small className="text-xs leading-relaxed text-muted-foreground">Use the combination to practise identifying nutrients—not to prescribe portions.</small></div>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Rice or other staple</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Provides carbohydrate; whole-grain choices can also provide fiber.</span></div>
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Tempeh, tofu, egg, or fish</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Contributes protein; the nutrient profile differs by food.</span></div>
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Vegetables, fruit, and water</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Can contribute fiber, water, vitamins, minerals, and other food components.</span></div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Illustrative Indonesian food examples only. This is not an individualized meal plan,
                portion recommendation, or substitute for clinical advice.
              </p>
            </CardContent>
          </Card>
          <p>
            There is no single eating pattern or calorie target that suits everyone. Nutrition needs
            and recommendations vary with age, growth, pregnancy or lactation, physical activity,
            health conditions, medications, culture, food access, and personal circumstances. Specific
            therapeutic or individualized advice belongs with an appropriately qualified health
            professional.
          </p>
        </section>

        <section aria-labelledby="nutrition-knowledge-check" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">06</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PAUSE AND RECALL</span>
              <h3 className="mt-1" id="nutrition-knowledge-check">Quick knowledge check</h3>
            </div>
          </div>
          <p className="mb-4">Which energy-yielding macronutrient provides approximately 9 kcal per gram?</p>
          <div aria-label="Choose one answer" className="flex flex-wrap gap-2" role="group">
            {quizOptions.map((option) => {
              const isSelected = selectedAnswer === option.value
              const isCorrect = option.value === 'fat'

              return (
                <Button
                  aria-pressed={isSelected}
                  className={`h-10 min-w-24 ${isSelected ? isCorrect ? 'border-emerald-600 bg-emerald-50 text-emerald-900 hover:bg-emerald-100' : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100' : ''}`}
                  key={option.value}
                  onClick={() => setSelectedAnswer(option.value)}
                  variant="outline"
                >
                  {option.label}
                  {isSelected && (isCorrect ? <Check /> : <RotateCcw />)}
                </Button>
              )
            })}
          </div>
          {selectedAnswer && (
            <div aria-live="polite" className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${selectedAnswer === 'fat' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}>
              {selectedAnswer === 'fat'
                ? 'Correct. Fat provides approximately 9 kcal/g; carbohydrate and protein provide about 4 kcal/g.'
                : 'Not quite. Think about the general energy conversion factors: carbohydrate 4, protein 4, fat 9 kcal/g.'}
            </div>
          )}
          {selectedAnswer && (
            <Button className="mt-2" onClick={resetQuiz} size="sm" variant="ghost">
              Try again <ArrowRight />
            </Button>
          )}
        </section>

        <details className="my-4 rounded-xl border bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2 font-medium text-foreground"><BookOpen size={16} /> Key terms</span>
            <span className="text-xs text-muted-foreground">Open glossary</span>
          </summary>
          <dl className="divide-y border-t px-4 pb-2">
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Nutrient</dt><dd>A component of food that contributes to energy, body structure, or the regulation of body processes.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Macronutrient</dt><dd>A nutrient generally needed in larger amounts. The term describes quantity, not importance.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Micronutrient</dt><dd>A vitamin or mineral generally needed in smaller amounts; micronutrients do not provide calories.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Digestion</dt><dd>Mechanical and chemical processes that break down food into components the body can handle.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Metabolism</dt><dd>The network of chemical reactions through which the body transforms and uses substances.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Dietary pattern</dt><dd>The combination of foods and drinks a person usually consumes over time.</dd></div>
          </dl>
        </details>

        <section aria-labelledby="nutrition-takeaways" className="my-5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="nutrition-takeaways"><Check className="size-5 text-emerald-700" /> Key takeaways</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>Nutrition links foods and their components with body processes and health across the life course.</li>
            <li>The six nutrient classes are carbohydrate, protein, fat, vitamins, minerals, and water.</li>
            <li>Carbohydrate, protein, and fat provide energy; vitamins, minerals, and water do not provide calories.</li>
            <li>Healthy dietary patterns emphasize adequacy, balance, moderation, diversity, and food safety—with individual needs in context.</li>
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Further reading</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">These learning notes summarize foundational concepts and are not a clinical guideline.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://medlineplus.gov/nutrition.html" rel="noreferrer" target="_blank">
                MedlinePlus (U.S. National Library of Medicine), Nutrition
              </a>
              <span>— nutrients, functions, and general nutrition basics.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" rel="noreferrer" target="_blank">
                World Health Organization, Healthy diet
              </a>
              <span>— principles of adequacy, balance, moderation, diversity, and safety.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works" rel="noreferrer" target="_blank">
                National Institute of Diabetes and Digestive and Kidney Diseases, Your Digestive System &amp; How it Works
              </a>
              <span>— digestion, nutrient absorption, transport, and use.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label" rel="noreferrer" target="_blank">
                U.S. Food and Drug Administration, How to Understand and Use the Nutrition Facts Label
              </a>
              <span>— reading serving information, calories, and nutrients on a food label.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#nutrition-objectives">Back to learning goals <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}

export default IntroductionToHumanNutrition
