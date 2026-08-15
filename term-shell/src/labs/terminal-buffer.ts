interface Terminal {
  tRows: number;
  tColumns: number;
  screenBuffer: ScreenBuffer;
  cursorPositionX: number;
  cursorPositionY: number;

  setValueAt?: (row: number, height: number, value: string) => void;
  moveUp?: () => void;
  moveDown?: () => void;
  moveLeft?: () => void;
  moveRight?: () => void;
  moveCursorToNextPosition?: () => void;
}

interface ScreenBuffer {
  bufferSize: Cell[][];
}

interface Cell {
  backgroundColor: string;
  forgroundColor: string;
  isItalic: boolean;
  isUnderline: boolean;
  value: string;
}

function setValueAt(
  this: Terminal,
  row: number,
  column: number,
  value: string,
) {
  if (row < 0 || row >= this.tRows || column < 0 || column >= this.tColumns) {
    console.error(`Row or Column values are out of bound: ${row}, ${column}`);
    return;
  }

  const cell = this.screenBuffer.bufferSize[row]?.[column];

  if (cell && this.moveCursorToNextPosition) {
    cell.value = value;
    this.moveCursorToNextPosition();
  }
}

function moveUp(this: Terminal) {
  const currentX = this.cursorPositionX;

  if (currentX === 0) return;

  this.cursorPositionX -= 1;
}

function moveDown(this: Terminal) {
  const currentX = this.cursorPositionX;

  if (currentX === this.tRows - 1) return;

  this.cursorPositionX += 1;
}

function moveLeft(this: Terminal) {
  const currentY = this.cursorPositionY;

  if (currentY === 0) return;

  this.cursorPositionY -= 1;
}

function moveRight(this: Terminal) {
  const currentY = this.cursorPositionY;

  if (currentY === this.tColumns - 1) return;

  this.cursorPositionY += 1;
}

function moveCursorToNextPosition(this: Terminal) {
  let newX = this.cursorPositionX;
  let newY = this.cursorPositionY;

  if (this.cursorPositionX >= 0 && this.cursorPositionX < this.tRows - 1) {
    if (this.cursorPositionY >= 0 && this.cursorPositionY < this.tColumns - 1) {
      newX = this.cursorPositionX;
      newY = this.cursorPositionY + 1;
    }

    if (
      this.cursorPositionY >= 0 &&
      this.cursorPositionY === this.tColumns - 1
    ) {
      newX = this.cursorPositionX + 1;
      newY = 0;
    }
  }
  if (this.cursorPositionX === this.tRows - 1) {
    if (this.cursorPositionY >= 0 && this.cursorPositionY < this.tColumns - 1) {
      newX = this.cursorPositionX;
      newY = this.cursorPositionY + 1;
    }
    if (
      this.cursorPositionY >= 0 &&
      this.cursorPositionY === this.tColumns - 1
    ) {
      newX = this.cursorPositionX;
      newY = 0;
    }
  }

  const isNewPositionValid = isCursorPositionValid(
    newX,
    newY,
    this.tRows,
    this.tColumns,
  );

  if (isNewPositionValid) {
    this.cursorPositionX = newX;
    this.cursorPositionY = newY;
  }
}

const isCursorPositionValid = (
  x: number,
  y: number,
  tRows: number,
  tColumns: number,
) => {
  if (x < 0 || x > tRows - 1) return false;
  if (y < 0 || y > tColumns - 1) return false;
  return true;
};

export const initializeTerminal = (rows = 80, columns = 24) => {
  // create buffer
  const buffArray: Cell[][] = [];
  for (let i = 0; i < rows; i++) {
    const row: Cell[] = [];
    for (let j = 0; j < columns; j++) {
      const cell: Cell = {
        backgroundColor: "#000",
        forgroundColor: "#fff",
        isItalic: false,
        isUnderline: false,
        value: " ",
      };
      row.push(cell);
    }
    buffArray.push(row);
  }

  const terminal: Terminal = {
    tRows: rows,
    tColumns: columns,
    screenBuffer: {
      bufferSize: buffArray,
    },
    cursorPositionX: 0,
    cursorPositionY: 0,
  };

  terminal.setValueAt = setValueAt.bind(terminal);
  terminal.moveUp = moveUp.bind(terminal);
  terminal.moveDown = moveDown.bind(terminal);
  terminal.moveLeft = moveLeft.bind(terminal);
  terminal.moveRight = moveRight.bind(terminal);
  terminal.moveCursorToNextPosition = moveCursorToNextPosition.bind(terminal);

  return terminal;
};
