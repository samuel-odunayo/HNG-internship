const crypto = require('crypto');

class StringAnalyzer {
  static computeProperties(value) {
    const length = value.length;
    
    // Check if palindrome (case-insensitive)
    const normalized = value.toLowerCase().replace(/\s/g, '');
    const is_palindrome = normalized === normalized.split('').reverse().join('');
    
    // Count unique characters
    const unique_characters = new Set(value).size;
    
    // Count words
    const word_count = value.trim().split(/\s+/).filter(w => w.length > 0).length;
    
    // Generate SHA-256 hash
    const sha256_hash = crypto.createHash('sha256').update(value).digest('hex');
    
    // Character frequency map
    const character_frequency_map = {};
    for (const char of value) {
      character_frequency_map[char] = (character_frequency_map[char] || 0) + 1;
    }
    
    return {
      length,
      is_palindrome,
      unique_characters,
      word_count,
      sha256_hash,
      character_frequency_map
    };
  }

  static generateHash(value) {
    return crypto.createHash('sha256').update(value).digest('hex');
  }

  static applyFilters(stringsArray, filters) {
    return stringsArray.filter(item => {
      const { value, properties } = item;
      
      if (filters.is_palindrome !== undefined && properties.is_palindrome !== filters.is_palindrome) {
        return false;
      }
      
      if (filters.min_length !== undefined && properties.length < filters.min_length) {
        return false;
      }
      
      if (filters.max_length !== undefined && properties.length > filters.max_length) {
        return false;
      }
      
      if (filters.word_count !== undefined && properties.word_count !== filters.word_count) {
        return false;
      }
      
      if (filters.contains_character !== undefined && 
          !value.toLowerCase().includes(filters.contains_character.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  }
}

module.exports = StringAnalyzer;