export { profile } from './profile.js';
export { skills } from './skills.js';
export { projects } from './projects.js';
export { education } from './education.js';
export { experience } from './experience.js';
export { certifications as recognition } from './certifications.js';
export { services } from './services.js';
export const asset = filename => import.meta.env.BASE_URL + encodeURIComponent(filename);
