import { ResearchPaperItem } from '../types/research-paper.types';

const RESEARCH_PAPER_DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt';

export const RESEARCH_PAPERS: ResearchPaperItem[] = Array.from({ length: 9 }, (_, index) => {
  const itemNumber = index + 1;
  const policyNumber = String(itemNumber).padStart(3, '0');

  return {
    id: `paper-${itemNumber}`,
    title: 'Lorem ipsum dolor',
    policyInsight: `Policy insight ${policyNumber}`,
    date: itemNumber % 2 === 1 ? '14 June 2023' : '21 April 2024',
    comments: 'Comment (06)',
    description: RESEARCH_PAPER_DESCRIPTION,
  };
});

export const RESEARCH_PAPERS_PAGE_SIZE = 9;
