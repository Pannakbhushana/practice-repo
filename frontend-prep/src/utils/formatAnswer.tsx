import React from "react";

/**
 * Formats answer text with fenced code blocks (```lang ... ```) and inline code (`...`).
 */
export const formatAnswerContent = (text: string): React.ReactNode => {
  if (!text.trim()) {
    return (
      <p className="text-slate-400 dark:text-slate-500 italic text-sm py-2">
        No answer added yet. Click the edit icon to add your notes, explanation, or code snippets.
      </p>
    );
  }

  const parts = text.split(/(```[\s\S]*?```)/g);
  return parts.map((part, index) => {
    if (part.startsWith("```") && part.endsWith("```")) {
      const match = part.match(/```(\w*)\n([\s\S]*?)```/);
      const language = match ? match[1] : "";
      const code = match ? match[2] : part.slice(3, -3);

      return (
        <div
          key={index}
          className="my-3 font-mono text-sm bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto border border-slate-800 dark:border-slate-900 relative group max-w-full"
        >
          {language && (
            <span className="absolute top-2 right-2 text-[10px] text-slate-500 tracking-wider uppercase font-bold select-none bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700">
              {language}
            </span>
          )}
          <pre className="whitespace-pre overflow-x-auto leading-relaxed">{code.trim()}</pre>
        </div>
      );
    }

    const subParts = part.split(/(`[^`\n]+`)/g);
    return (
      <span key={index} className="leading-relaxed whitespace-pre-wrap text-slate-700 dark:text-slate-300">
        {subParts.map((subPart, subIndex) => {
          if (subPart.startsWith("`") && subPart.endsWith("`")) {
            return (
              <code
                key={subIndex}
                className="px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 font-mono text-xs border border-slate-200 dark:border-slate-700 font-semibold"
              >
                {subPart.slice(1, -1)}
              </code>
            );
          }

          return subPart.split("\n").map((line, lineIdx, array) => (
            <span key={lineIdx}>
              {line}
              {lineIdx < array.length - 1 && <br />}
            </span>
          ));
        })}
      </span>
    );
  });
};
