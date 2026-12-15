// The admin marks a blank with underscores; the API stores it as [[n]]
export const BLANK = "___"

// any run of underscores is a blank
const BLANK_PATTERN = /_+/g

export const countBlanks = (sentence: string) => sentence.match(BLANK_PATTERN)?.length ?? 0

// text around the blanks: "I saw ___ elephant" -> ["I saw ", " elephant"]
export const splitByBlanks = (sentence: string) => sentence.split(BLANK_PATTERN)

// "I saw ___ elephant" -> "I saw [[1]] elephant", blanks are numbered in order
export const toTemplate = (sentence: string) => {
    let blankIndex = 0
    return sentence.replace(BLANK_PATTERN, () => `[[${++blankIndex}]]`)
}
