import { TOTAL_LEVELS } from '../data/worlds.js';

const STORAGE_KEY = 'molt_living_paper_save_v1';

const DEFAULT_SAVE = {
  unlockedLevelIndex: 0,
  completedLevels: {},
  collectedShardIds: [],
  seenWorldCinematics: [1],
  selectedSkin: 'classic',
  settings: {
    masterVolume: 0.8,
    musicVolume: 0.65,
    sfxVolume: 0.85,
    muted: false,
    graphicsQuality: 'high'
  }
};

class SaveManager {
  constructor() {
    this.data = this._loadLocal();
    this.cloudSyncFn = null;
  }

  _loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        settings: {
          ...DEFAULT_SAVE.settings,
          ...(parsed.settings || {})
        }
      };
    } catch {
      return structuredClone(DEFAULT_SAVE);
    }
  }

  save() {
    try {
      const serialized = JSON.stringify(this.data);
      localStorage.setItem(STORAGE_KEY, serialized);
      if (this.cloudSyncFn) {
        this.cloudSyncFn(STORAGE_KEY, serialized);
      }
    } catch (err) {
      console.warn('[SaveManager] Failed to persist save:', err);
    }
  }

  mergeCloudData(raw) {
    if (!raw) return;
    try {
      const cloud = JSON.parse(raw);
      if (typeof cloud.unlockedLevelIndex === 'number') {
        this.data.unlockedLevelIndex = Math.max(
          this.data.unlockedLevelIndex,
          cloud.unlockedLevelIndex
        );
      }
      if (Array.isArray(cloud.collectedShardIds)) {
        const merged = new Set([...this.data.collectedShardIds, ...cloud.collectedShardIds]);
        this.data.collectedShardIds = Array.from(merged);
      }
      if (cloud.completedLevels && typeof cloud.completedLevels === 'object') {
        for (const [k, v] of Object.entries(cloud.completedLevels)) {
          const cur = this.data.completedLevels[k];
          if (!cur || v.stars > cur.stars || v.shards > cur.shards) {
            this.data.completedLevels[k] = v;
          }
        }
      }
      this.save();
    } catch {

    }
  }

  getTotalShards() {
    return this.data.collectedShardIds.length;
  }

  hasShard(shardUid) {
    return this.data.collectedShardIds.includes(shardUid);
  }

  collectShard(shardUid) {
    if (!this.data.collectedShardIds.includes(shardUid)) {
      this.data.collectedShardIds.push(shardUid);
      this.save();
      return true;
    }
    return false;
  }

  completeLevel(levelIndex, shardsInLevel, totalShardsInLevel, elapsedMs) {
    const stars = shardsInLevel >= totalShardsInLevel ? 3 : shardsInLevel >= Math.ceil(totalShardsInLevel / 2) ? 2 : 1;
    const prev = this.data.completedLevels[levelIndex];
    this.data.completedLevels[levelIndex] = {
      shards: Math.max(prev?.shards || 0, shardsInLevel),
      totalShards: totalShardsInLevel,
      stars: Math.max(prev?.stars || 0, stars),
      bestTimeMs: prev?.bestTimeMs ? Math.min(prev.bestTimeMs, elapsedMs) : elapsedMs
    };

    if (levelIndex + 1 < TOTAL_LEVELS) {
      this.data.unlockedLevelIndex = Math.max(this.data.unlockedLevelIndex, levelIndex + 1);
    }
    this.save();
    return stars;
  }

  isLevelUnlocked(levelIndex) {
    return levelIndex <= this.data.unlockedLevelIndex;
  }

  getLevelRecord(levelIndex) {
    return this.data.completedLevels[levelIndex] || null;
  }

  getSettings() {
    return this.data.settings;
  }

  updateSettings(patch) {
    this.data.settings = { ...this.data.settings, ...patch };
    this.save();
  }

  getSelectedSkin() {
    return this.data.selectedSkin || 'classic';
  }

  setSelectedSkin(skinId) {
    this.data.selectedSkin = skinId;
    this.save();
  }

  hasSeenWorldCinematic(worldId) {
    return Array.isArray(this.data.seenWorldCinematics) && this.data.seenWorldCinematics.includes(worldId);
  }

  markWorldCinematicSeen(worldId) {
    if (!Array.isArray(this.data.seenWorldCinematics)) {
      this.data.seenWorldCinematics = [1];
    }
    if (!this.data.seenWorldCinematics.includes(worldId)) {
      this.data.seenWorldCinematics.push(worldId);
      this.save();
    }
  }

  resetProgress() {
    const keepSettings = { ...this.data.settings };
    this.data = structuredClone(DEFAULT_SAVE);
    this.data.settings = keepSettings;
    this.save();
  }
}

export const saveManager = new SaveManager();
