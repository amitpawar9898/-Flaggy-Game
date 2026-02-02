import random
import sys
from io import StringIO

flags = [
    {'country': 'United States', 'flag': '🇺🇸'},
    {'country': 'Canada', 'flag': '🇨🇦'},
    {'country': 'United Kingdom', 'flag': '🇬🇧'},
    {'country': 'France', 'flag': '🇫🇷'},
    {'country': 'Germany', 'flag': '🇩🇪'},
    {'country': 'Japan', 'flag': '🇯🇵'},
    {'country': 'Australia', 'flag': '🇦🇺'},
    {'country': 'Brazil', 'flag': '🇧🇷'},
    {'country': 'India', 'flag': '🇮🇳'},
    {'country': 'China', 'flag': '🇨🇳'},
]

def play_game():
    score = 0
    random.shuffle(flags)
    for item in flags[:5]:  # play 5 rounds
        print(f"What country has this flag: {item['flag']}")
        answer = input("Your answer: ").strip().lower()
        if answer == item['country'].lower():
            print("Correct!")
            score += 1
        else:
            print(f"Wrong! It's {item['country']}")
    print(f"Your score: {score}/5")

def test_game():
    old_stdin = sys.stdin
    sys.stdin = StringIO("United States\nCanada\nUnited Kingdom\nFrance\nGermany\n")
    play_game()
    sys.stdin = old_stdin

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == 'test':
        test_game()
    else:
        play_game()