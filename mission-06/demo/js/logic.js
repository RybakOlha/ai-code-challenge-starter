function checkSequence(expected, actual) {
  return Array.isArray(expected) && Array.isArray(actual) && expected.length > 0 && expected.length === actual.length && expected.every((value, index) => value === actual[index]);
}
