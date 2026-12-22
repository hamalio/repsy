export type MarkdownEdit = (text: string, start: number, end: number) => { text: string, cursor: number }

const lastLine = (text: string) => text.replace(/\n$/, "").split("\n").pop() ?? ""

const insertLine = (text: string, start: number, end: number, prefix: string, blankBefore: boolean) => {
    const before = text.slice(0, start)
    let breaks = ""

    if (before && !before.endsWith("\n\n")) {
        const needed = blankBefore ? 2 : 1
        breaks = "\n".repeat(needed - (before.endsWith("\n") ? 1 : 0))
    }

    const head = before + breaks + prefix + text.slice(start, end)
    return { text: head + text.slice(end), cursor: head.length }
}

export const insertHeading: MarkdownEdit = (text, start, end) =>
    insertLine(text, start, end, "## ", true)

export const insertExample: MarkdownEdit = (text, start, end) => {
    const isContinued = lastLine(text.slice(0, start)).startsWith("- ")
    return insertLine(text, start, end, "- ", !isContinued)
}

export const insertStep: MarkdownEdit = (text, start, end) => {
    const previous = lastLine(text.slice(0, start)).match(/^(\d+)\. /)
    const number = previous ? Number(previous[1]) + 1 : 1
    return insertLine(text, start, end, `${number}. `, !previous)
}

export const highlight: MarkdownEdit = (text, start, end) => {
    const selected = text.slice(start, end)
    const head = `${text.slice(0, start)}**${selected}`
    return { text: `${head}**${text.slice(end)}`, cursor: selected ? head.length + 2 : head.length }
}
