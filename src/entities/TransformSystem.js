import { PAPER_FORMS, FORM_META } from '../config/gameConfig.js';

export class TransformSystem {
  constructor(levelIndex) {
    this.availableForms = this.getAvailableFormsForLevel(levelIndex);
    this.currentIndex = 0;
  }

  getAvailableFormsForLevel(levelIndex) {
    const forms = [PAPER_FORMS.CREATURE];
    if (levelIndex >= FORM_META[PAPER_FORMS.BALL].unlockLevel) {
      forms.push(PAPER_FORMS.BALL);
    }
    if (levelIndex >= FORM_META[PAPER_FORMS.BIRD].unlockLevel) {
      forms.push(PAPER_FORMS.BIRD);
    }
    if (levelIndex >= FORM_META[PAPER_FORMS.BRIDGE].unlockLevel) {
      forms.push(PAPER_FORMS.BRIDGE);
    }
    return forms;
  }

  getCurrentForm() {
    return this.availableForms[this.currentIndex] || PAPER_FORMS.CREATURE;
  }

  cycleNext() {
    if (this.availableForms.length <= 1) return null;
    this.currentIndex = (this.currentIndex + 1) % this.availableForms.length;
    return this.getCurrentForm();
  }

  selectByIndex(idx) {
    if (idx < 0 || idx >= this.availableForms.length) return null;
    if (idx === this.currentIndex) return null;
    this.currentIndex = idx;
    return this.getCurrentForm();
  }
}
