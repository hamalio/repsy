from typing import Optional

BLANK = "[[1]]"


def validate_choice_question(
    template: str,
    correct_option_id: Optional[int],
    options: Optional[list[str]],
    correct_index: Optional[int],
) -> None:
    if template.count(BLANK) != 1:
        raise ValueError("A choice question has exactly one blank")

    uses_default_set = correct_option_id is not None
    uses_own_options = options is not None

    if uses_default_set and uses_own_options:
        raise ValueError("Pass either correct_option_id or options, not both")

    if not uses_default_set and not uses_own_options:
        raise ValueError("Pass correct_option_id or options")

    if uses_own_options and correct_index not in range(len(options)):
        raise ValueError("correct_index is out of range")
