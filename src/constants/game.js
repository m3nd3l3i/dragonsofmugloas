export const GAME_STORAGE_KEY = 'dragon_game_state';
export const VIEW_STORAGE_KEY = `${GAME_STORAGE_KEY}_view`;
export const SOLVED = 'solved';
export const FAILED = 'failed';
export const MESSAGES = 'messages';
export const DEFAULT = 'default';
export const SECONDARY = 'secondary';
export const SHOP = 'shop';
export const REPUTATION = 'reputation';
export const HELP = 'help';
export const SESSION_ENDED = 'Your session has ended. Please start a new adventure.';
export const SESSION_DEAD_MESSAGES = ['status 404', 'Not Found'];
export const GAME_OVER = 'Game Over'

export const TASK_PROBABILITY = {
  'easy': [
    { label: 'Piece of cake', description: 'trivial, almost no risk' },
    { label: 'Sure thing', description: 'straightforward, low stakes' },
    { label: 'Walk in the park', description: 'manageable, minor effort' }
  ],
  'medium': [
    { label: 'Quite likely', description: 'good odds, but stay alert' },
    { label: 'Hmmm...', description: 'uncertain outcome, moderate risk' }
  ],
  'hard': [
    { label: 'Gamble', description: 'could go either way' },
    { label: 'Risky', description: 'significant danger of failure' },
    { label: 'Rather detrimental', description: 'harmful odds, proceed with caution' },
  ],
  'deadly': [
    { label: 'Suicide', description: 'near-impossible, attempt at your own peril' },
    { label: 'Playing with fire', description: 'very dangerous, high stakes' }
  ]
}