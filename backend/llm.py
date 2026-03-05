def parse_user_prompt(prompt: str) -> str:
    """
    Simple local LLM simulation.
    Converts user prompt into a query string suitable for OSM search.
    """
    return prompt.replace("Find ", "").replace(" in ", " ").lower()