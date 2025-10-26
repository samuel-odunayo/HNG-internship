class StringStore {
  constructor() {
    this.strings = new Map();
  }

  add(id, data) {
    this.strings.set(id, data);
  }

  get(id) {
    return this.strings.get(id);
  }

  getAll() {
    return Array.from(this.strings.values());
  }

  exists(id) {
    return this.strings.has(id);
  }

  delete(id) {
    return this.strings.delete(id);
  }
}

module.exports = new StringStore();
