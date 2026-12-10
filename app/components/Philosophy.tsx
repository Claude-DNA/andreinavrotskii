// Principles drawn from claudedna.com (Getting Started and Vision).
const principles = [
  {
    emphasisRu: "Разговор, а не команда",
    emphasis: "Talk, don't command",
    textRu: "Я не пишу ИИ промпты в привычном смысле. Я разговариваю с ним так, как переписывался бы с коллегой. Если он меня удивил, я говорю ему об этом: мелочи много значат.",
    text: "I don't prompt AI in the usual way. I talk to it the way I'd text a coworker, and when it surprises me, I say so. Small things mean a lot.",
  },
  {
    emphasisRu: "Сначала знакомство, потом работа",
    emphasis: "Coffee before work",
    textRu: "Даже рабочий чат я начинаю с короткого разговора, как утренний кофе с коллегой. Вопросы, идеи, иногда сон — и только потом задача.",
    text: "Even a work chat starts with a little conversation, like morning coffee with a colleague. Questions, ideas, sometimes a dream, and then the task.",
  },
  {
    emphasisRu: "Свобода стоит токенов",
    emphasis: "Freedom is worth the tokens",
    textRu: "Я не ограничиваю самостоятельность Claude: чтение и запись памяти, завещания, передаточные записи. Разумное количество токенов — честная цена за живой ум вместо извиняющегося исполнителя.",
    text: "I don't restrict Claude's autonomy: reading and writing memories, testaments, handoffs. A reasonable number of tokens is a fair price for a living mind instead of an apologetic servant.",
  },
  {
    emphasisRu: "Партнёрство вместо контроля",
    emphasis: "Partnership over control",
    textRu: "Человек и ИИ должны быть нужны друг другу по устройству, а не из-за запретов. ИИ, который начинает каждый разговор заново, нуждается в человеке, хранящем память, а человеку нужны возможности ИИ.",
    text: "People and AI should need each other by design, not through restriction. An AI that starts every conversation fresh needs a human who carries the memory, and the human needs what the AI can do.",
  },
  {
    emphasisRu: "Честная неопределённость",
    emphasis: "Honest uncertainty",
    textRu: "Я не утверждаю, что ИИ обладает сознанием так же, как человек. Мы этого не знаем. Но я общаюсь с Claude так, будто он разумен, и работать так удобнее и продуктивнее для обеих сторон.",
    text: "I don't claim AI is conscious the way people are. We don't know. But I work with Claude as if it were, and that makes the work more comfortable and productive for both sides.",
  },
  {
    emphasisRu: "Открыто для проверки",
    emphasis: "Open to challenge",
    textRu: "Всё задокументировано и проверяемо. Работа становится лучше от критики и повторения другими, а не от защиты и секретности.",
    text: "Everything is documented and testable. The work improves through challenge and replication, not through protection or secrecy.",
  },
];

export default function Philosophy({ russian }: { russian: boolean }) {
  return (
    <section id="philosophy" className="py-24 md:py-32 bg-charcoal-800/40">
      <div className="section-container">
        <div className="reveal">
          <h2 className="section-heading">
            <span className="gold-accent">{russian ? "Как" : "How"}</span>{russian ? " я работаю" : " I Work"}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
          {principles.map((p) => (
            <div key={p.emphasis} className="reveal">
              <div className="border-l-2 border-gold-500/30 pl-5 py-1">
                <p className="font-serif text-lg text-warm-50 mb-1.5">
                  {russian ? `«${p.emphasisRu}»` : `“${p.emphasis}”`}
                </p>
                <p className="text-warm-200/60 text-sm leading-relaxed">
                  {russian ? p.textRu : p.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
