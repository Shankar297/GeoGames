export class GeoGameEngine {
  constructor(gameId, questions) {
    this.state = {
      gameId,
      status: 'playing',
      questions,
      currentIndex: 0,
      currentQuestion: questions[0] || null,
      score: 0,
      streak: 0,
      maxStreak: 0,
      attemptsCurrentQuestion: 0,
      firstTryCorrectCount: 0,
      totalAttempts: 0,
      startTime: Date.now(),
      endTime: null,
      elapsedSeconds: 0,
      lastAnswerResult: null,
      history: []
    };
  }

  getState() {
    return { ...this.state };
  }

  submitAnswer(selectedId) {
    if (this.state.status !== 'playing' || !this.state.currentQuestion) {
      return { isCorrect: false, isComplete: true, attempts: 0, scoreDelta: 0 };
    }

    const currentQ = this.state.currentQuestion;
    const isMatch = selectedId.toLowerCase() === currentQ.targetId.toLowerCase();
    this.state.attemptsCurrentQuestion += 1;
    this.state.totalAttempts += 1;

    let scoreDelta = 0;

    if (isMatch) {
      const isFirst = this.state.attemptsCurrentQuestion === 1;
      if (isFirst) {
        this.state.firstTryCorrectCount += 1;
        this.state.streak += 1;
        if (this.state.streak > this.state.maxStreak) {
          this.state.maxStreak = this.state.streak;
        }
        scoreDelta = 100 + Math.min(this.state.streak * 15, 100);
      } else {
        this.state.streak = 0;
        scoreDelta = Math.max(20, 100 - this.state.attemptsCurrentQuestion * 25);
      }

      this.state.score += scoreDelta;
      this.state.lastAnswerResult = 'correct';

      this.state.history.push({
        targetId: currentQ.targetId,
        targetName: currentQ.targetName,
        attempts: this.state.attemptsCurrentQuestion,
        isFirstTry: isFirst,
        timeSpentMs: 0
      });

      this.state.currentIndex += 1;
      this.state.attemptsCurrentQuestion = 0;

      if (this.state.currentIndex >= this.state.questions.length) {
        this.state.status = 'completed';
        this.state.endTime = Date.now();
        this.state.elapsedSeconds = Math.round((this.state.endTime - this.state.startTime) / 1000);
        this.state.currentQuestion = null;
        return { isCorrect: true, isComplete: true, attempts: this.state.attemptsCurrentQuestion, scoreDelta };
      } else {
        this.state.currentQuestion = this.state.questions[this.state.currentIndex];
        return { isCorrect: true, isComplete: false, attempts: this.state.attemptsCurrentQuestion, scoreDelta };
      }
    } else {
      this.state.streak = 0;
      this.state.lastAnswerResult = 'incorrect';

      if (this.state.attemptsCurrentQuestion >= 3) {
        this.state.lastAnswerResult = 'reveal';
      }

      return { isCorrect: false, isComplete: false, attempts: this.state.attemptsCurrentQuestion, scoreDelta: 0 };
    }
  }

  getAccuracy() {
    if (this.state.questions.length === 0) return 0;
    return Math.round((this.state.firstTryCorrectCount / this.state.questions.length) * 100);
  }

  getStarRating() {
    const acc = this.getAccuracy();
    if (acc >= 90) return 3;
    if (acc >= 65) return 2;
    return 1;
  }
}

export function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function getDailySeed(date = new Date()) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  return y * 10000 + m * 100 + d;
}
