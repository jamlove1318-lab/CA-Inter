import { BaseQuestion, ImportanceLevel, UserQuestionProgress, McqQuestion, DescriptiveQuestion } from '../types/question';
import { QuestionGeneratorService } from './questionGeneratorService';
import { shuffleMcqOptions } from '../utils/mcqUtils';

const STORAGE_KEY = 'ca_inter_prep_user_progress_v1';

export class SpacedRepetitionService {
  /**
   * Retrieves all user question progress records from localStorage.
   */
  public static getAllProgress(): Record<string, UserQuestionProgress> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return {};
      return JSON.parse(data);
    } catch {
      return {};
    }
  }

  /**
   * Records a user's attempt at answering an MCQ or Descriptive question.
   */
  public static recordAttempt(
    questionId: string,
    subjectId: string,
    isCorrectOrPassed: boolean,
    scoreAwarded?: number,
    userTextOrOption?: string
  ): void {
    const all = this.getAllProgress();
    const existing = all[questionId] || {
      questionId,
      subjectId,
      attemptsCount: 0,
      lastAttemptDate: new Date().toISOString()
    };

    existing.attemptsCount += 1;
    existing.lastAttemptDate = new Date().toISOString();
    existing.isCorrect = isCorrectOrPassed;
    if (scoreAwarded !== undefined) existing.lastScore = scoreAwarded;
    if (userTextOrOption !== undefined) {
      existing.lastSelectedOption = userTextOrOption;
      existing.lastUserAnswerText = userTextOrOption;
    }

    all[questionId] = existing;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch (e) {
      console.error('Failed to save user progress', e);
    }
  }

  /**
   * Question selection rules:
   * 1. Attempted questions are excluded from normal practice.
   * 2. Previously attempted HIGH-importance questions remain available in revision mode.
   * 3. Unanswered questions remain available.
   */
  public static filterQuestions<T extends BaseQuestion>(
    questions: T[],
    options?: {
      subjectId?: string;
      chapterId?: string;
      onlyHighYield?: boolean;
      masteryTier?: 'all' | 'beginner' | 'intermediate' | 'hard';
      revisionOnly?: boolean;
      excludeAttempted?: boolean;
    }
  ): T[] {
    const progress = this.getAllProgress();

    return questions.filter((q) => {
      // Filter by subject
      if (options?.subjectId && options.subjectId !== 'all' && q.subjectId !== options.subjectId) {
        return false;
      }
      // Filter by chapter
      if (options?.chapterId && options.chapterId !== 'all' && q.chapterId !== options.chapterId) {
        return false;
      }
      // Filter by high yield only if requested
      if (options?.onlyHighYield && q.importance !== 'HIGH') {
        return false;
      }
      // Filter by mastery tier if specified
      if (options?.masteryTier && options.masteryTier !== 'all') {
        if (options.masteryTier === 'beginner') {
          if (q.difficulty !== 'Beginner / Foundation' && q.masteryTier !== 'beginner') return false;
        } else if (options.masteryTier === 'hard') {
          if (q.difficulty !== 'Tough / Tricky' && q.difficulty !== 'Examiner Favorite' && q.masteryTier !== 'hard') return false;
        } else if (options.masteryTier === 'intermediate') {
          if (q.difficulty === 'Beginner / Foundation') return false;
        }
      }

      const userProg = progress[q.id];
      const isAttempted = Boolean(userProg && userProg.attemptsCount > 0);

      // Revision mode: ONLY previously attempted HIGH importance questions are included.
      // Attempted LOW-importance questions are retired from normal practice.
      if (options?.revisionOnly) {
        return q.importance === 'HIGH' && isAttempted;
      }

      // Normal practice mode:
      // Retire attempted LOW-importance questions from normal practice.
      if (isAttempted && q.importance === 'LOW') {
        return false;
      }

      // Keep attempted HIGH-importance questions for revision mode rather than normal new practice.
      
      if (isAttempted) {
        return false;
      }

      // Unattempted questions are always included!
      return true;
    });
  }

  /**
   * Retrieves an unattempted MCQ or falls back to an available generated template.
   */
  public static getNextInfiniteMcq(
    existingList: McqQuestion[],
    subjectId?: string,
    chapterId?: string
  ): McqQuestion {
    const filtered = this.filterQuestions(existingList, { subjectId, chapterId });
    if (filtered.length > 0) {
      // Prioritize unattempted questions
      const progress = this.getAllProgress();
      const unattempted = filtered.filter(q => !progress[q.id] || progress[q.id].attemptsCount === 0);
      if (unattempted.length > 0) {
        return shuffleMcqOptions(unattempted[Math.floor(Math.random() * unattempted.length)]);
      }
    }
    // Generate fresh algorithmic question!
    return QuestionGeneratorService.generateDynamicMcq(subjectId);
  }

  /**
   * Retrieves an unattempted descriptive question or falls back to an available generated template.
   */
  public static getNextInfiniteDescriptive(
    existingList: DescriptiveQuestion[],
    subjectId?: string
  ): DescriptiveQuestion {
    const filtered = this.filterQuestions(existingList, { subjectId });
    if (filtered.length > 0) {
      const progress = this.getAllProgress();
      const unattempted = filtered.filter(q => !progress[q.id] || progress[q.id].attemptsCount === 0);
      if (unattempted.length > 0) {
        return unattempted[Math.floor(Math.random() * unattempted.length)];
      }
    }
    // Generate fresh algorithmic descriptive problem!
    return QuestionGeneratorService.generateDynamicDescriptiveQuestion(subjectId);
  }

  /**
   * Get stats for how many low-importance questions have been retired,
   * and how many high-importance questions are active in the revision loop.
   */
  public static getRepetitionStats(): {
    retiredLowImportanceCount: number;
    activeHighYieldLoopCount: number;
    totalAttempted: number;
  } {
    const progress = this.getAllProgress();
    let retiredLow = 0;
    let activeHigh = 0;

    Object.values(progress).forEach((item) => {
      if (item.attemptsCount > 0) {
        if (item.isCorrect) {
          retiredLow++;
        } else {
          activeHigh++;
        }
      }
    });

    const keys = Object.keys(progress);
    return {
      retiredLowImportanceCount: retiredLow,
      activeHighYieldLoopCount: activeHigh,
      totalAttempted: keys.length
    };
  }

  /**
   * Toggle bookmark status
   */
  public static toggleBookmark(questionId: string, subjectId: string): boolean {
    const all = this.getAllProgress();
    const existing = all[questionId] || {
      questionId,
      subjectId,
      attemptsCount: 0,
      lastAttemptDate: new Date().toISOString()
    };
    existing.bookmarked = !existing.bookmarked;
    all[questionId] = existing;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    return existing.bookmarked;
  }

  public static isBookmarked(questionId: string): boolean {
    const all = this.getAllProgress();
    return !!all[questionId]?.bookmarked;
  }
}
