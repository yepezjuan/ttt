const gameBoard = () => {
  const board = Array(9).fill("-");

  // keep on declutterin from shit not needed from connect4
  const makeMove = (index, token) => {
    if (board[index] != "-") return false;
    else {
      board[index] = token;
      return true;
    }
  };

  const getBoard = () => board;

  const printBoard = () => {
    console.log(board.slice(0, 3), board.slice(3, 6), board.slice(6, 9));
  };
  return { getBoard, makeMove, printBoard };
};

function makePlayer(name, mark) {
  return {
    name: name,
    mark: mark,
  };
}

function gameController() {
  let playerOne = makePlayer("playerOne", "x");
  let playerTwo = makePlayer("playerTwo", "o");

  let gameOver = false;

  const board = gameBoard();

  let activePlayer = playerOne;

  const getActivePlayer = () => activePlayer;

  const switchPlayer = () => {
    activePlayer = activePlayer == playerOne ? playerTwo : playerOne;
  };

  const playRound = (index) => {
    if (!board.makeMove(index, activePlayer.mark)) {
      console.log("spot,taken try again");
      return;
    }
    board.printBoard();
    // TODO: need to add win logic for this section
    checkWin();
    switchPlayer();
    console.log(`${getActivePlayer().name}'s turn`);
  };

  const checkWin = () => {
    // checking if the 8 sequences have 'x' or 'o'
  };

  return { switchPlayer, getActivePlayer, playRound, checkWin };
}

// lastyl would be a fn connecting to the front end
let game = gameController();

game.playRound(0);
