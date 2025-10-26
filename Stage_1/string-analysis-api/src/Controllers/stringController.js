const StringAnalyzer = require('../services/stringAnalyzer');
const NaturalLanguageParser = require('../services/naturalLanguageParser');
const stringStore = require('../Models/stringStore');

class StringController {
  static createString(req, res) {
    const { value } = req.body;
    
    // Validate request
    if (!req.body.hasOwnProperty('value')) {
      return res.status(400).json({ error: 'Missing "value" field in request body' });
    }
    
    if (typeof value !== 'string') {
      return res.status(422).json({ error: 'Invalid data type for "value" (must be string)' });
    }
    
    // Compute properties
    const properties = StringAnalyzer.computeProperties(value);
    const id = properties.sha256_hash;
    
    // Check if already exists
    if (stringStore.exists(id)) {
      return res.status(409).json({ error: 'String already exists in the system' });
    }
    
    // Store the string
    const stringData = {
      id,
      value,
      properties,
      created_at: new Date().toISOString()
    };
    
    stringStore.add(id, stringData);
    
    res.status(201).json(stringData);
  }

  static getString(req, res) {
    const { string_value } = req.params;
    
    // Compute hash to find the string
    const hash = StringAnalyzer.generateHash(string_value);
    const stringData = stringStore.get(hash);
    
    if (!stringData) {
      return res.status(404).json({ error: 'String does not exist in the system' });
    }
    
    res.status(200).json(stringData);
  }

  static getAllStrings(req, res) {
    const filters = {};
    
    // Parse query parameters
    if (req.query.is_palindrome !== undefined) {
      if (req.query.is_palindrome !== 'true' && req.query.is_palindrome !== 'false') {
        return res.status(400).json({ error: 'Invalid value for is_palindrome (must be true or false)' });
      }
      filters.is_palindrome = req.query.is_palindrome === 'true';
    }
    
    if (req.query.min_length !== undefined) {
      const minLength = parseInt(req.query.min_length);
      if (isNaN(minLength) || minLength < 0) {
        return res.status(400).json({ error: 'Invalid value for min_length (must be non-negative integer)' });
      }
      filters.min_length = minLength;
    }
    
    if (req.query.max_length !== undefined) {
      const maxLength = parseInt(req.query.max_length);
      if (isNaN(maxLength) || maxLength < 0) {
        return res.status(400).json({ error: 'Invalid value for max_length (must be non-negative integer)' });
      }
      filters.max_length = maxLength;
    }
    
    if (req.query.word_count !== undefined) {
      const wordCount = parseInt(req.query.word_count);
      if (isNaN(wordCount) || wordCount < 0) {
        return res.status(400).json({ error: 'Invalid value for word_count (must be non-negative integer)' });
      }
      filters.word_count = wordCount;
    }
    
    if (req.query.contains_character !== undefined) {
      if (typeof req.query.contains_character !== 'string' || req.query.contains_character.length !== 1) {
        return res.status(400).json({ error: 'Invalid value for contains_character (must be single character)' });
      }
      filters.contains_character = req.query.contains_character;
    }
    
    // Get all strings and apply filters
    const allStrings = stringStore.getAll();
    const filteredStrings = StringAnalyzer.applyFilters(allStrings, filters);
    
    res.status(200).json({
      data: filteredStrings,
      count: filteredStrings.length,
      filters_applied: filters
    });
  }

  static filterByNaturalLanguage(req, res) {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({ error: 'Missing "query" parameter' });
    }
    
    // Parse natural language query
    const filters = NaturalLanguageParser.parse(query);
    
    if (Object.keys(filters).length === 0) {
      return res.status(400).json({ error: 'Unable to parse natural language query' });
    }
    
    // Apply filters
    const allStrings = stringStore.getAll();
    const filteredStrings = StringAnalyzer.applyFilters(allStrings, filters);
    
    res.status(200).json({
      data: filteredStrings,
      count: filteredStrings.length,
      interpreted_query: {
        original: query,
        parsed_filters: filters
      }
    });
  }

  static deleteString(req, res) {
    const { string_value } = req.params;
    
    // Compute hash to find the string
    const hash = StringAnalyzer.generateHash(string_value);
    
    if (!stringStore.exists(hash)) {
      return res.status(404).json({ error: 'String does not exist in the system' });
    }
    
    stringStore.delete(hash);
    
    res.status(204).send();
  }
}

module.exports = StringController;
