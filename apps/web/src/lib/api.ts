export class APIClient {
  baseURL: string;
  cache: Map<string, any>;
  constructor(baseURL: string = import.meta.env.API_URL) {
    this.baseURL = baseURL;
    this.cache = new Map();
  }
  async getArticle(slug: string) {
    const cached = this.cache.get(slug);
    if (cached && Date.now() - cached.ts < 60_000) return cached.data;
    const res = await fetch(`${this.baseURL}/api/content/${slug}`);
    const data = await res.json();
    this.cache.set(slug, { data, ts: Date.now() });
    return data;
  }
}
