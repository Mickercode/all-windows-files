const ITEMS = [
  "4 live products",
  "AI-native team",
  "Ships fast",
  "Lagos and beyond",
];

export function ProofBar() {
  return (
    <div className="bg-lblue py-4 border-y border-navy/10">
      <div className="flex overflow-x-auto gap-8 px-6 max-w-7xl mx-auto lg:px-8">
        {ITEMS.map((item, i) => (
          <span
            key={item}
            className={
              "text-sm text-navy font-medium px-8 whitespace-nowrap" +
              (i < ITEMS.length - 1 ? " border-r border-navy/20" : "")
            }
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
