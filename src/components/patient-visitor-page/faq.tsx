// Rendered below and emitted as FAQPage JSON-LD by src/layouts/main.astro,
// so the structured data always matches the visible text.
// `inSchema: false` keeps an item visible but out of the JSON-LD.
export const FAQ_SECTIONS: {
  title: string;
  items: { q: string; a: string; inSchema?: boolean }[];
}[] = [
  {
    title: "Inpatient Hospitalization",
    items: [
      {
        q: "Why is someone admitted?",
        a: "Admission typically occurs when a person poses an imminent risk to themselves or others, cannot perform daily activities, or needs immediate crisis care.",
      },
      {
        q: "How is admission decided?",
        a: "A mental health professional evaluates the individual’s condition. Involuntary admission may occur if safety is a concern.",
      },
      {
        q: "How long is the average stay?",
        a: "Most inpatient stays last 14–21 days, depending on severity and treatment response.",
      },
      {
        q: "What happens during the stay?",
        a: "Patients receive psychiatric evaluation, medication management, group therapy, and discharge planning.",
      },
      {
        q: "What’s the daily routine like?",
        a: "Days include meals, therapy, recreation, and rest. Staff monitor and adjust treatment. A registered nurse is on-site 24/7.",
      },
      {
        q: "Are personal items allowed?",
        a: "Yes, but with restrictions—3–4 days of clothing, basic toiletries, and slip-on shoes. No items with strings or laces.",
      },
      {
        q: "Can patients bring food?",
        a: "Only if permitted by a provider for dietary reasons.",
      },
    ],
  },
  {
    title: "Treatment & Recovery",
    items: [
      {
        q: "What kind of treatment is provided?",
        a: "Treatment includes medication, cognitive behavioral therapy (CBT), family counseling, and crisis intervention.",
      },
      {
        q: "Is recovery possible?",
        a: "Yes. Inpatient care stabilizes symptoms and prepares individuals for long-term recovery.",
      },
      {
        q: "What happens after discharge?",
        a: "Patients receive a discharge plan with follow-up appointments, referrals, medication instructions, and support group recommendations.",
      },
    ],
  },
  {
    title: "Intensive Outpatient Program (IOP)",
    items: [
      {
        q: "What is an IOP?",
        a: "A non-residential treatment program offering structured therapy 3 days per week for 4 hours per day.",
      },
      {
        // Conflicts with the outpatient page ("ages 55 years and older");
        // kept out of the schema until the client confirms the age range.
        q: "Who is it for?",
        a: "Adults 18+ with moderate to severe symptoms, often transitioning from inpatient care.",
        inSchema: false,
      },
      {
        q: "What services are included?",
        a: "Group therapy, individual therapy, and medication management.",
      },
      {
        q: "What’s a typical day like?",
        a: "Sessions include psychoeducation, mindfulness, skill-building, and goal-setting.",
      },
      {
        q: "Can I still work?",
        a: "Yes. IOPs are flexible to accommodate work, school, or family obligations.",
      },
      {
        q: "What happens after IOP?",
        a: "Discharge planning includes referrals to therapy, support groups, or continued care.",
      },
      {
        q: "How do I enroll?",
        a: "Start with a mental health assessment or a referral from a provider.",
      },
    ],
  },
];

export default function FAQsPage() {
  return (
    <section className="bg-white py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-8 text-center">
          Frequently Asked Questions
        </h1>

        <div className="space-y-12">
          {FAQ_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="text-2xl font-semibold text-primary mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3 text-gray-700 leading-relaxed list-disc pl-6">
                {section.items.map((item) => (
                  <li key={item.q}>
                    <strong>{item.q}</strong> {item.a}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
