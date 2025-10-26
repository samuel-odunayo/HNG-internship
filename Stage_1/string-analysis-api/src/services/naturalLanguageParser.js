class NaturalLanguageParser {
  static parse(query) {
    const filters = {};
    const lowerQuery = query.toLowerCase();
    
    // Check for palindrome
    if (lowerQuery.includes('palindrom')) {
      filters.is_palindrome = true;
    }
    
    // Check for word count
    if (lowerQuery.includes('single word')) {
      filters.word_count = 1;
    } else if (lowerQuery.includes('two word')) {
      filters.word_count = 2;
    } else if (lowerQuery.includes('three word')) {
      filters.word_count = 3;
    }
    
    // Check for length constraints
    const longerMatch = lowerQuery.match(/longer than (\d+)/);
    if (longerMatch) {
      filters.min_length = parseInt(longerMatch[1]) + 1;
    }
    
    const shorterMatch = lowerQuery.match(/shorter than (\d+)/);
    if (shorterMatch) {
      filters.max_length = parseInt(shorterMatch[1]) - 1;
    }
    
    const exactLengthMatch = lowerQuery.match(/exactly (\d+) character/);
    if (exactLengthMatch) {
      const len = parseInt(exactLengthMatch[1]);
      filters.min_length = len;
      filters.max_length = len;
    }
    
    // Check for contains character
    const containsMatch = lowerQuery.match(/contain(?:s|ing)? (?:the )?(?:letter|character) ([a-z])/);
    if (containsMatch) {
      filters.contains_character = containsMatch[1];
    }
    
    // Check for first vowel (a)
    if (lowerQuery.includes('first vowel')) {
      filters.contains_character = 'a';
    }
    
    return filters;
  }
}

module.exports = NaturalLanguageParser;