// Divider rule pattern from Prompt 1. Use between sections on white-bg pages.
// Section transitions between black and white are hard cuts by design — do not
// soften them with this rule.
export function DividerRule() {
  return <div className="border-t border-gray-100" />;
}
