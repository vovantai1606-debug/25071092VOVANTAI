import pygame
import random
import sys

pygame.init()

WIDTH, HEIGHT = 800, 600
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Mini Shooting Game")

WHITE = (255, 255, 255)
RED = (255, 0, 0)
BLUE = (0, 0, 255)
GREEN = (0, 255, 0)
BLACK = (0, 0, 0)

font = pygame.font.SysFont("Arial", 24)
large_font = pygame.font.SysFont("Arial", 48)

player = pygame.Rect(WIDTH//2, HEIGHT-50, 40, 20)

bullets = []
targets = []

SPAWN_ENEMY = pygame.USEREVENT + 1
pygame.time.set_timer(SPAWN_ENEMY, 1000)

clock = pygame.time.Clock()

score = 0
game_over = False

def reset_game():
    global player, bullets, targets, score, game_over
    player = pygame.Rect(WIDTH//2, HEIGHT-50, 40, 20)
    bullets.clear()
    targets.clear()
    score = 0
    game_over = False
    
    for _ in range(5):
        targets.append(pygame.Rect(random.randint(0, WIDTH-40), random.randint(-150, -50), 40, 40))

reset_game()

while True:
    screen.fill(WHITE)

    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            pygame.quit()
            sys.exit()
            
        if event.type == SPAWN_ENEMY and not game_over:
            targets.append(pygame.Rect(random.randint(0, WIDTH-40), -40, 40, 40))

        if event.type == pygame.KEYDOWN:
            if game_over:
                if event.key == pygame.K_r:
                    reset_game()
            else:
                if event.key == pygame.K_SPACE:
                    bullets.append(pygame.Rect(player.centerx-5, player.y, 10, 20))

    if not game_over:
        keys = pygame.key.get_pressed()
        if keys[pygame.K_LEFT] and player.x > 0:
            player.x -= 5
        if keys[pygame.K_RIGHT] and player.x < WIDTH-40:
            player.x += 5

        # Move bullets and handle collisions
        for bullet in bullets[:]:
            bullet.y -= 5
            if bullet.y < 0:
                bullets.remove(bullet)
            else:
                hit = False
                for target in targets[:]:
                    if bullet.colliderect(target):
                        targets.remove(target)
                        bullets.remove(bullet)
                        score += 10
                        hit = True
                        break
                if hit:
                    continue

        # Move targets and check game over
        for target in targets[:]:
            target.y += 2
            if target.y > HEIGHT:
                game_over = True
            elif target.colliderect(player):
                game_over = True

    pygame.draw.rect(screen, RED, player)

    for target in targets:
        pygame.draw.rect(screen, BLUE, target)

    for bullet in bullets:
        pygame.draw.rect(screen, GREEN, bullet)

    score_text = font.render(f"Score: {score}", True, BLACK)
    screen.blit(score_text, (10, 10))

    if game_over:
        game_over_text = large_font.render("GAME OVER", True, BLACK)
        restart_text = font.render("Press R to Restart", True, BLACK)
        screen.blit(game_over_text, (WIDTH//2 - game_over_text.get_width()//2, HEIGHT//2 - 50))
        screen.blit(restart_text, (WIDTH//2 - restart_text.get_width()//2, HEIGHT//2 + 10))

    pygame.display.flip()
    clock.tick(60)
