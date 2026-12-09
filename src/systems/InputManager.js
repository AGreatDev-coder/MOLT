import Phaser from 'phaser';

export class InputManager {
  constructor(scene) {
    this.scene = scene;
    this.keys = scene.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      leftArrow: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      rightArrow: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      up: Phaser.Input.Keyboard.KeyCodes.W,
      upArrow: Phaser.Input.Keyboard.KeyCodes.UP,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      shift: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      interact: Phaser.Input.Keyboard.KeyCodes.E,
      pause: Phaser.Input.Keyboard.KeyCodes.ESC,
      restart: Phaser.Input.Keyboard.KeyCodes.R,
      form1: Phaser.Input.Keyboard.KeyCodes.ONE,
      form2: Phaser.Input.Keyboard.KeyCodes.TWO,
      form3: Phaser.Input.Keyboard.KeyCodes.THREE,
      form4: Phaser.Input.Keyboard.KeyCodes.FOUR
    });

    this.touch = {
      left: false,
      right: false,
      jumpHeld: false,
      jumpJustPressed: false,
      transformJustPressed: false,
      interactJustPressed: false,
      pauseJustPressed: false
    };
  }

  isLeft() {
    return this.keys.left.isDown || this.keys.leftArrow.isDown || this.touch.left;
  }

  isRight() {
    return this.keys.right.isDown || this.keys.rightArrow.isDown || this.touch.right;
  }

  isJumpHeld() {
    return (
      this.keys.space.isDown ||
      this.keys.up.isDown ||
      this.keys.upArrow.isDown ||
      this.touch.jumpHeld
    );
  }

  isJumpJustPressed() {
    const kb =
      Phaser.Input.Keyboard.JustDown(this.keys.space) ||
      Phaser.Input.Keyboard.JustDown(this.keys.up) ||
      Phaser.Input.Keyboard.JustDown(this.keys.upArrow);
    const t = this.touch.jumpJustPressed;
    this.touch.jumpJustPressed = false;
    return kb || t;
  }

  isTransformJustPressed() {
    const kb = Phaser.Input.Keyboard.JustDown(this.keys.shift);
    const t = this.touch.transformJustPressed;
    this.touch.transformJustPressed = false;
    return kb || t;
  }

  isInteractJustPressed() {
    const kb = Phaser.Input.Keyboard.JustDown(this.keys.interact);
    const t = this.touch.interactJustPressed;
    this.touch.interactJustPressed = false;
    return kb || t;
  }

  isPauseJustPressed() {
    const kb = Phaser.Input.Keyboard.JustDown(this.keys.pause);
    const t = this.touch.pauseJustPressed;
    this.touch.pauseJustPressed = false;
    return kb || t;
  }

  isRestartJustPressed() {
    return Phaser.Input.Keyboard.JustDown(this.keys.restart);
  }

  getDirectFormKey() {
    if (Phaser.Input.Keyboard.JustDown(this.keys.form1)) return 0;
    if (Phaser.Input.Keyboard.JustDown(this.keys.form2)) return 1;
    if (Phaser.Input.Keyboard.JustDown(this.keys.form3)) return 2;
    if (Phaser.Input.Keyboard.JustDown(this.keys.form4)) return 3;
    return -1;
  }
}
