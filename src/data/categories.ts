import type { CategoryId, CategoryMeta } from '../types/tool';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'ai',
    label: { tr: 'Yapay Zeka & Ajanlar', en: 'AI & Agents' },
    shortLabel: { tr: 'Yapay Zeka', en: 'AI' },
    tagline: {
      tr: 'Açık kaynak ajan skilleri, MCP sunucuları, bellek/harness katmanları, yerel LLM ve kodlama ajanları',
      en: 'Open-source agent skills, MCP servers, memory & harness frameworks, local LLMs, and coding agents',
    },
    accentHex: '#2563eb',
    subcategories: [
      { id: 'skills-mcp', label: { tr: 'Agent Skills & MCP', en: 'Agent Skills & MCP' } },
      { id: 'harness-memory', label: { tr: 'Harness, Bellek & Bağlam', en: 'Harness, Memory & Context' } },
      { id: 'coding-agents', label: { tr: 'Kodlama Ajanları', en: 'Coding Agents' } },
      { id: 'local-llm', label: { tr: 'Yerel LLM & Arayüz', en: 'Local LLMs & UI' } },
      { id: 'image-automation', label: { tr: 'Otomasyon & Çoklu Ajan', en: 'Automation & Multi-Agent' } },
    ],
  },
  {
    id: 'web',
    label: { tr: 'Web Geliştirme', en: 'Web Dev' },
    shortLabel: { tr: 'Web', en: 'Web' },
    tagline: {
      tr: 'Yüksek yıldızlı açık kaynak çatılar, UI & animasyon kütüphaneleri, ücretsiz API’ler ve web ajan skilleri',
      en: 'High-starred open-source frameworks, UI & motion libraries, public APIs, and web agent skills',
    },
    accentHex: '#059669',
    subcategories: [
      { id: 'frameworks', label: { tr: 'Çatılar & Build', en: 'Frameworks & Build' } },
      { id: 'ui-styling', label: { tr: 'UI, Stil & Animasyon', en: 'UI, Styling & Motion' } },
      { id: 'backend-data', label: { tr: 'Backend, API & Veri', en: 'Backend, APIs & Data' } },
      { id: 'testing-dx', label: { tr: 'Test, SEO, Scraping & Skiller', en: 'Testing, SEO & Skills' } },
    ],
  },
  {
    id: 'graphic-design',
    label: { tr: 'Grafik Tasarım', en: 'Graphic Design' },
    shortLabel: { tr: 'Tasarım', en: 'Design' },
    tagline: {
      tr: 'Tasarım & diyagram ajan skilleri, açık kaynak tasarım yazılımları, ikon paketleri, AI büyütme ve 3D',
      en: 'Design & diagram agent skills, open-source design suites, icon kits, local AI upscalers, and 3D',
    },
    accentHex: '#ea580c',
    subcategories: [
      { id: 'design-skills', label: { tr: 'Tasarım & Diyagram Skilleri', en: 'Design & Diagram Skills' } },
      { id: 'design-vector', label: { tr: 'Arayüz, Vektör & Çizim', en: 'UI, Vector & Drawing' } },
      { id: 'icons-assets', label: { tr: 'İkon & Tasarım Sistemleri', en: 'Icons & Design Systems' } },
      { id: 'fonts-colors', label: { tr: 'Font, Renk & Kreatif Kod', en: 'Fonts, Colors & Creative' } },
      { id: 'image-processing', label: { tr: 'Görsel & AI Büyütme', en: 'Image & AI Upscaling' } },
      { id: '3d-webgl', label: { tr: '3D & WebGL', en: '3D & WebGL' } },
    ],
  },
  {
    id: 'video-editing',
    label: { tr: 'Video Düzenleme', en: 'Video Editing' },
    shortLabel: { tr: 'Video', en: 'Video' },
    tagline: {
      tr: 'Açık kaynak video editörleri, AI video & FFmpeg ajan skilleri, kodla motion, ekran kaydı ve ses araçları',
      en: 'Open-source video editors, AI video & FFmpeg agent skills, programmatic motion, screen capture, and audio',
    },
    accentHex: '#e11d48',
    subcategories: [
      { id: 'ai-video-skills', label: { tr: 'AI Video & Agent Skilleri', en: 'AI Video & Agent Skills' } },
      { id: 'editors', label: { tr: 'Kurgu & Kesme', en: 'Video Editors' } },
      { id: 'motion-code', label: { tr: 'Kodla Video & Motion', en: 'Code Video & Motion' } },
      { id: 'recording-media', label: { tr: 'Ekran Kaydı & Medya', en: 'Recording & Media' } },
      { id: 'encoding-audio', label: { tr: 'FFmpeg, Altyazı & Ses', en: 'FFmpeg, Captions & Audio' } },
    ],
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>,
);
