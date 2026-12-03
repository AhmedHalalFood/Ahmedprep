import type { MathNode, QuizText } from "@/lib/digital-sat-weekly-quiz"

const node = (tag: MathNode["tag"], ...children: (string | MathNode)[]): MathNode => ({ tag, children })

function expression(source: string): MathNode {
  let depth = 0
  for (let i = 0; i < source.length; i++) {
    if (source[i] === "(") depth++
    if (source[i] === ")") depth--
    if (depth === 0 && source[i] === "/" && !/[=+−<>≤≥]/.test(source.replace(/\([^()]*\)/g, ""))) {
      return node("mfrac", expression(source.slice(0, i)), expression(source.slice(i + 1)))
    }
  }

  const tokens = source.match(/√|\d+(?:\.\d+)?|[a-zπ]|[^\s]/gi) ?? []
  let index = 0
  function atom(): MathNode {
    const token = tokens[index++]
    if (token === "(") {
      const inside = row()
      index++
      return node("mrow", node("mo", "("), inside, node("mo", ")"))
    }
    if (token === "√") return node("msqrt", atom())
    return node(/^\d/.test(token) ? "mn" : /^[a-zπ]$/i.test(token) ? "mi" : "mo", token)
  }
  function row(): MathNode {
    const children: MathNode[] = []
    while (index < tokens.length && tokens[index] !== ")") {
      const base = atom()
      if (tokens[index] === "^" && index + 1 < tokens.length) {
        index++
        children.push(node("msup", base, atom()))
      } else {
        children.push(base)
      }
    }
    return node("mrow", ...children)
  }
  return row()
}

export function academyNotation(text: string): QuizText {
  return text.split(/\$([^$]+)\$/).map((part, index) => index % 2 ? { math: expression(part) } : part)
}

// The testing calculator interprets clipboard input as LaTeX.
export function calculatorClipboardExpression(input: string) {
  return input
    .replace(/([xy])_(\d+)/g, "$1_{$2}")
    .replace(/\^\(([^()]+)\)|\^([a-z]|\d+)/gi, (_, grouped: string | undefined, single: string | undefined) => `^{${grouped ?? single}}`)
    .replace(/sqrt\(([^()]*)\)/g, (_, inside: string) => `\\sqrt{${inside}}`)
    .replace(/\b(abs|mean|median)\(/g, "\\operatorname{$1}(")
    .replace(/sin\(/g, "\\sin(")
    .replaceAll("~", "\\sim ")
    .replaceAll("<=", "\\le ")
    .replaceAll(">=", "\\ge ")
    .replaceAll("*", "\\cdot ")
    .replace(/=\{([^{}]*)\}/g, (_, pieces: string) => `=\\left\\{${pieces}\\right\\}`)
}
