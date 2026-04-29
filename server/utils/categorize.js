function categorize(text) {
  text = text.toLowerCase();

  if (text.includes("food") || text.includes("pizza"))
    return "Food";

  if (text.includes("uber") || text.includes("bus"))
    return "Travel";

  if (text.includes("rent"))
    return "Housing";

  return "Other";
}

module.exports = categorize;