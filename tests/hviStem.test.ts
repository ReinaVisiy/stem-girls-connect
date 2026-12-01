import {describe, expect, it} from 'vitest';
import {cohortSlugFromPath, normalizeHviContent, secureWebUrl} from '../shared/hviStem';

describe('HVI-STEM cohort content', () => {
  it('reads existing cohort drafts and excludes deprecated figures', () => {
    const content = normalizeHviContent({
      phaseOne:'Legacy overview',
      facilitators:['MC'],
      projects:[{ title:'Project', description:'Proposal' }],
      metrics:[{ value:23, label:'Graduates' }],
    });
    expect(content.phaseOneIntro).toBe('Legacy overview');
    expect(content.facilitators[0].name).toBe('MC');
    expect(content.projects[0].response).toBe('Proposal');
    expect(content).not.toHaveProperty('metrics');
  });

  it('includes only explicit public permissions and removes private attribution', () => {
    const content = normalizeHviContent({quotes:[
      {text:'One',permission:'named',attribution:'First',note:'Private'},
      {text:'Two',permission:'anonymous',attribution:'Private'},
      {text:'Three',permission:'denied',attribution:'Private'},
      {text:'Four',attribution:'Private'},
    ]});
    expect(content.quotes).toEqual([
      {text:'One',permission:'named',attribution:'First'},
      {text:'Two',permission:'anonymous',attribution:''},
    ]);
  });

  it('accepts HTTPS forms and a single valid cohort path', () => {
    expect(secureWebUrl('https://forms.example/apply')).toBe('https://forms.example/apply');
    expect(secureWebUrl('mailto:desk@example.com')).toBeNull();
    expect(secureWebUrl('http://forms.example/apply')).toBeNull();
    expect(cohortSlugFromPath('cohorts/2026')).toBe('2026');
    expect(cohortSlugFromPath('cohorts/2026/extra')).toBeNull();
  });
});
