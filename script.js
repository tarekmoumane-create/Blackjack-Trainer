class BlackjackGame {
    constructor() {
        this.deck = [];
        this.playerHand = [];
        this.dealerHand = [];
        this.bank = 1000;
        this.currentBet = 0;
        this.gameInProgress = false;
        this.trainingMode = true;
        this.basicStrategyTable = this.createBasicStrategyTable();
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateDisplay();
        this.logMessage("Welcome to Blackjack Basic Strategy Trainer!", "info");
    }

    initializeElements() {
        // Game control elements
        this.trainingModeBtn = document.getElementById('trainingModeBtn');
        this.normalModeBtn = document.getElementById('normalModeBtn');
        this.resetBankBtn = document.getElementById('resetBankBtn');
        
        // Game state elements
        this.bankAmount = document.getElementById('bankAmount');
        this.betAmount = document.getElementById('betAmount');
        this.currentBetDisplay = document.getElementById('currentBet');
        
        // Hand displays
        this.dealerHandValue = document.getElementById('dealerHandValue');
        this.playerHandValue = document.getElementById('playerHandValue');
        this.dealerCards = document.getElementById('dealerCards');
        this.playerCards = document.getElementById('playerCards');
        this.dealerStatus = document.getElementById('dealerStatus');
        this.playerStatus = document.getElementById('playerStatus');
        
        // Action buttons
        this.dealBtn = document.getElementById('dealBtn');
        this.hitBtn = document.getElementById('hitBtn');
        this.standBtn = document.getElementById('standBtn');
        this.doubleBtn = document.getElementById('doubleBtn');
        this.splitBtn = document.getElementById('splitBtn');
        
        // Training feedback
        this.trainingFeedback = document.getElementById('trainingFeedback');
        this.feedbackTitle = document.getElementById('feedbackTitle');
        this.feedbackMessage = document.getElementById('feedbackMessage');
        this.basicStrategyAdvice = document.getElementById('basicStrategyAdvice');
        
        // Game log
        this.logMessages = document.getElementById('logMessages');
    }

    attachEventListeners() {
        // Mode toggle
        this.trainingModeBtn.addEventListener('click', () => this.setTrainingMode(true));
        this.normalModeBtn.addEventListener('click', () => this.setTrainingMode(false));
        
        // Bank reset
        this.resetBankBtn.addEventListener('click', () => this.resetBank());
        
        // Chip buttons
        document.querySelectorAll('.chip-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const amount = parseInt(btn.dataset.amount);
                this.betAmount.value = amount;
                this.updateBetDisplay();
            });
        });
        
        // Bet amount input
        this.betAmount.addEventListener('input', () => this.updateBetDisplay());
        
        // Game actions
        this.dealBtn.addEventListener('click', () => this.dealCards());
        this.hitBtn.addEventListener('click', () => this.hit());
        this.standBtn.addEventListener('click', () => this.stand());
        this.doubleBtn.addEventListener('click', () => this.doubleDown());
        this.splitBtn.addEventListener('click', () => this.split());
    }

    createBasicStrategyTable() {
        // Basic Strategy Table - Hard Totals
        const hardTotals = {
            // 8 or less: Always Hit
            8: { 2: 'H', 3: 'H', 4: 'H', 5: 'H', 6: 'H', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            9: { 2: 'H', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            10: { 2: 'D', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'D', 8: 'D', 9: 'D', 10: 'H', A: 'H' },
            11: { 2: 'D', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'D', 8: 'D', 9: 'D', 10: 'D', A: 'D' },
            12: { 2: 'H', 3: 'H', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            13: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            14: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            15: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            16: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            17: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' },
            18: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' },
            19: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' },
            20: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' },
            21: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' }
        };

        // Soft Totals (Ace + other cards)
        const softTotals = {
            13: { 2: 'H', 3: 'H', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            14: { 2: 'H', 3: 'H', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            15: { 2: 'H', 3: 'H', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            16: { 2: 'H', 3: 'H', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            17: { 2: 'D', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            18: { 2: 'S', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'S', 8: 'S', 9: 'H', 10: 'H', A: 'S' },
            19: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'D', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' },
            20: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' }
        };

        // Pairs
        const pairs = {
            2: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            3: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            4: { 2: 'H', 3: 'H', 4: 'H', 5: 'P', 6: 'P', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            5: { 2: 'D', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'D', 8: 'D', 9: 'D', 10: 'H', A: 'H' },
            6: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'H', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            7: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'H', 9: 'H', 10: 'H', A: 'H' },
            8: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'P', 9: 'P', 10: 'P', A: 'P' },
            9: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'S', 8: 'P', 9: 'P', 10: 'S', A: 'S' },
            10: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', A: 'S' },
            A: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'P', 9: 'P', 10: 'P', A: 'P' }
        };

        return { hardTotals, softTotals, pairs };
    }

    createDeck() {
        const suits = ['♠', '♥', '♦', '♣'];
        const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        const deck = [];

        // Create 8 decks
        for (let deckNum = 0; deckNum < 8; deckNum++) {
            for (let suit of suits) {
                for (let value of values) {
                    deck.push({
                        suit: suit,
                        value: value,
                        color: (suit === '♥' || suit === '♦') ? 'red' : 'black'
                    });
                }
            }
        }

        return this.shuffleDeck(deck);
    }

    shuffleDeck(deck) {
        const shuffled = [...deck];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    dealCards() {
        if (this.gameInProgress) return;

        const betAmount = parseInt(this.betAmount.value);
        if (betAmount <= 0 || betAmount > this.bank) {
            alert('Invalid bet amount!');
            return;
        }

        this.currentBet = betAmount;
        this.bank -= betAmount;
        this.gameInProgress = true;

        // Create new deck if needed
        if (this.deck.length < 20) {
            this.deck = this.createDeck();
            this.logMessage("New deck shuffled!", "info");
        }

        // Clear previous hands
        this.playerHand = [];
        this.dealerHand = [];
        this.clearCards();
        this.hideTrainingFeedback();

        // Deal initial cards
        this.playerHand.push(this.deck.pop());
        this.dealerHand.push(this.deck.pop());
        this.playerHand.push(this.deck.pop());
        this.dealerHand.push(this.deck.pop());

        this.updateDisplay();
        this.updateButtons();
        this.logMessage(`Dealt cards. Bet: $${this.currentBet}`, "info");

        // Check for natural blackjack
        const playerBlackjack = this.calculateHandValue(this.playerHand) === 21;
        const dealerBlackjack = this.calculateHandValue(this.dealerHand) === 21;

        if (playerBlackjack && dealerBlackjack) {
            this.endGame("Push - Both players have blackjack!");
            this.bank += this.currentBet;
        } else if (playerBlackjack) {
            this.endGame("Blackjack! You win!");
            this.bank += Math.floor(this.currentBet * 2.5);
        } else if (dealerBlackjack) {
            this.endGame("Dealer has blackjack. You lose!");
        }
    }

    hit() {
        if (!this.gameInProgress || this.playerHand.length === 0) return;

        // Check if this move follows basic strategy
        const feedback = this.checkPlayerAction('hit');
        
        this.playerHand.push(this.deck.pop());
        this.updateDisplay();

        const handValue = this.calculateHandValue(this.playerHand);
        if (handValue > 21) {
            this.endGame("Bust! You lose!");
        } else {
            this.updateButtons();
        }

        this.logMessage(`Hit - Hand value: ${handValue}`, "info");
    }

    stand() {
        if (!this.gameInProgress) return;

        // Check if this move follows basic strategy
        const feedback = this.checkPlayerAction('stand');

        this.dealerPlay();
        this.endGame();
        this.logMessage("Stand", "info");
    }

    doubleDown() {
        if (!this.gameInProgress || this.playerHand.length !== 2 || this.currentBet > this.bank) return;

        // Check if this move follows basic strategy
        const feedback = this.checkPlayerAction('double');

        this.bank -= this.currentBet;
        this.currentBet *= 2;

        this.playerHand.push(this.deck.pop());
        this.updateDisplay();

        const handValue = this.calculateHandValue(this.playerHand);
        if (handValue > 21) {
            this.endGame("Bust after double down! You lose!");
        } else {
            this.dealerPlay();
            this.endGame();
        }

        this.logMessage(`Double down - Final hand value: ${handValue}`, "info");
    }

    split() {
        // Simplified split logic - for now just log the action
        this.logMessage("Split functionality not implemented in this version", "info");
    }

    dealerPlay() {
        while (this.calculateHandValue(this.dealerHand) < 17) {
            this.dealerHand.push(this.deck.pop());
            this.updateDisplay();
        }
    }

    endGame(message = null) {
        this.gameInProgress = false;
        this.updateButtons();

        if (message) {
            this.logMessage(message, message.includes("win") ? "win" : message.includes("lose") ? "loss" : "info");
            return;
        }

        const playerValue = this.calculateHandValue(this.playerHand);
        const dealerValue = this.calculateHandValue(this.dealerHand);

        let result;
        if (playerValue > 21) {
            result = "You bust! You lose!";
        } else if (dealerValue > 21) {
            result = "Dealer busts! You win!";
            this.bank += this.currentBet * 2;
        } else if (playerValue > dealerValue) {
            result = "You win!";
            this.bank += this.currentBet * 2;
        } else if (dealerValue > playerValue) {
            result = "You lose!";
        } else {
            result = "Push!";
            this.bank += this.currentBet;
        }

        this.logMessage(result, result.includes("win") ? "win" : result.includes("lose") ? "loss" : "info");
    }

    calculateHandValue(hand) {
        let value = 0;
        let aces = 0;

        for (let card of hand) {
            if (card.value === 'A') {
                aces++;
                value += 11;
            } else if (['J', 'Q', 'K'].includes(card.value)) {
                value += 10;
            } else {
                value += parseInt(card.value);
            }
        }

        while (value > 21 && aces > 0) {
            value -= 10;
            aces--;
        }

        return value;
    }

    getBasicStrategyAdvice(playerHand, dealerCard) {
        const playerValue = this.calculateHandValue(playerHand);
        const dealerValue = dealerCard.value === 'A' ? 'A' : 
                           ['J', 'Q', 'K'].includes(dealerCard.value) ? 10 : parseInt(dealerCard.value);

        // Check for pairs first
        if (playerHand.length === 2 && playerHand[0].value === playerHand[1].value) {
            const pairValue = playerHand[0].value === 'A' ? 'A' : parseInt(playerHand[0].value);
            const advice = this.basicStrategyTable.pairs[pairValue]?.[dealerValue];
            if (advice) {
                return { action: advice, type: 'pair' };
            }
        }

        // Check for soft hands
        const hasAce = playerHand.some(card => card.value === 'A');
        const aceCount = playerHand.filter(card => card.value === 'A').length;
        const nonAceValue = playerHand.filter(card => card.value !== 'A')
                                     .reduce((sum, card) => sum + (['J', 'Q', 'K'].includes(card.value) ? 10 : parseInt(card.value)), 0);

        if (hasAce && aceCount === 1 && nonAceValue > 0 && nonAceValue <= 9) {
            const softTotal = 11 + nonAceValue;
            const advice = this.basicStrategyTable.softTotals[softTotal]?.[dealerValue];
            if (advice) {
                return { action: advice, type: 'soft' };
            }
        }

        // Hard totals
        const advice = this.basicStrategyTable.hardTotals[playerValue]?.[dealerValue];
        return { action: advice || 'S', type: 'hard' };
    }


    checkPlayerAction(action) {
        if (!this.trainingMode) return { correct: true, message: "" };

        const dealerCard = this.dealerHand[0];
        const advice = this.getBasicStrategyAdvice(this.playerHand, dealerCard);
        
        if (!advice) return { correct: true, message: "" };

        const actionMap = {
            'hit': 'H',
            'stand': 'S',
            'double': 'D',
            'split': 'P'
        };

        const playerAction = actionMap[action.toLowerCase()];
        const isCorrect = playerAction === advice.action;

        let message = "";
        if (isCorrect) {
            message = "Correct! That's the optimal basic strategy play.";
        } else {
            const actionNames = {
                'H': 'Hit',
                'S': 'Stand',
                'D': 'Double Down',
                'P': 'Split'
            };
            message = `Incorrect. Basic strategy recommends: ${actionNames[advice.action]}`;
        }

        this.showTrainingFeedback(isCorrect, message, advice.action);
        return { correct: isCorrect, message };
    }

    showTrainingFeedback(isCorrect, message, correctAction) {
        this.feedbackTitle.textContent = isCorrect ? "Correct!" : "Incorrect";
        this.feedbackTitle.className = isCorrect ? "correct" : "incorrect";
        this.feedbackMessage.textContent = message;
        
        const actionNames = {
            'H': 'Hit',
            'S': 'Stand',
            'D': 'Double Down',
            'P': 'Split'
        };
        this.basicStrategyAdvice.textContent = actionNames[correctAction] || correctAction;

        this.trainingFeedback.className = `training-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    }

    hideTrainingFeedback() {
        this.trainingFeedback.classList.add('hidden');
    }

    updateDisplay() {
        // Update bank and bet
        this.bankAmount.textContent = this.bank;
        this.currentBetDisplay.textContent = this.currentBet;

        // Update hand values
        this.playerHandValue.textContent = this.calculateHandValue(this.playerHand);
        this.dealerHandValue.textContent = this.gameInProgress && this.dealerHand.length > 1 ? 
            this.calculateHandValue(this.dealerHand) : 
            this.dealerHand.length > 0 ? this.dealerHand[0].value === 'A' ? '11' : 
            ['J', 'Q', 'K'].includes(this.dealerHand[0].value) ? '10' : this.dealerHand[0].value : '0';

        // Update card displays
        this.displayCards(this.playerCards, this.playerHand, false);
        this.displayCards(this.dealerCards, this.dealerHand, this.gameInProgress);

        // Clear status messages
        this.playerStatus.textContent = '';
        this.dealerStatus.textContent = '';
    }

    displayCards(container, hand, hideSecond) {
        container.innerHTML = '';
        
        hand.forEach((card, index) => {
            if (hideSecond && index === 1) {
                const hiddenCard = document.createElement('div');
                hiddenCard.className = 'card hidden-card';
                hiddenCard.textContent = '?';
                container.appendChild(hiddenCard);
            } else {
                const cardElement = document.createElement('div');
                cardElement.className = `card ${card.color}`;
                
                const topValue = document.createElement('div');
                topValue.className = 'card-value';
                topValue.textContent = card.value;
                
                const suit = document.createElement('div');
                suit.className = 'card-suit';
                suit.textContent = card.suit;
                
                const bottomValue = document.createElement('div');
                bottomValue.className = 'card-value bottom';
                bottomValue.textContent = card.value;
                
                cardElement.appendChild(topValue);
                cardElement.appendChild(suit);
                cardElement.appendChild(bottomValue);
                
                container.appendChild(cardElement);
            }
        });
    }

    clearCards() {
        this.playerCards.innerHTML = '';
        this.dealerCards.innerHTML = '';
    }

    updateButtons() {
        const canBet = !this.gameInProgress && this.bank > 0;
        const canAct = this.gameInProgress && this.calculateHandValue(this.playerHand) <= 21;
        const canDouble = canAct && this.playerHand.length === 2 && this.currentBet <= this.bank;

        this.dealBtn.disabled = !canBet;
        this.hitBtn.disabled = !canAct;
        this.standBtn.disabled = !canAct;
        this.doubleBtn.disabled = !canDouble;
        this.splitBtn.disabled = true; // Not implemented
    }

    updateBetDisplay() {
        const bet = parseInt(this.betAmount.value) || 0;
        this.betAmount.value = Math.min(bet, this.bank);
    }

    setTrainingMode(isTraining) {
        this.trainingMode = isTraining;
        
        if (isTraining) {
            this.trainingModeBtn.classList.add('active');
            this.normalModeBtn.classList.remove('active');
            this.logMessage("Training mode enabled - Basic strategy advice will be shown", "info");
        } else {
            this.normalModeBtn.classList.add('active');
            this.trainingModeBtn.classList.remove('active');
            this.hideTrainingFeedback();
            this.logMessage("Normal play mode enabled", "info");
        }
    }

    resetBank() {
        this.bank = 1000;
        this.currentBet = 0;
        this.updateDisplay();
        this.logMessage("Bank reset to $1000", "info");
    }

    logMessage(message, type = "info") {
        const logElement = document.createElement('div');
        logElement.className = `log-message ${type}`;
        logElement.textContent = `${new Date().toLocaleTimeString()}: ${message}`;
        
        this.logMessages.appendChild(logElement);
        this.logMessages.scrollTop = this.logMessages.scrollHeight;
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BlackjackGame();
});
