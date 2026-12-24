from ursina import *
import math, random

app = Ursina(title='ИНТЕЛЛЕКТ-ПРОФАЙЛЕР 3D // СТОЛ ПСИХОЛОГИЧЕСКОЙ ДУЭЛИ', borderless=False)

# Атмосфера тёмной комнаты допроса в стиле Inscryption
window.color = color.rgb32(6, 5, 12)
scene.fog_color = color.rgb32(8, 6, 16)
scene.fog_density = 0.045

# Камера игрока, сидящего за столом (свободный курсор мыши)
camera.position = (0, 3.6, -4.8)
camera.rotation_x = 22
mouse.locked = False

# Пол, тёмные стены и потолок комнаты
Entity(model='plane', scale=(30, 1, 30), color=color.rgb32(10, 8, 18))
Entity(model='cube', position=(0, 5, 8), scale=(30, 12, 0.5), color=color.rgb32(14, 11, 24))
Entity(model='cube', position=(-9, 5, 0), scale=(0.5, 12, 30), color=color.rgb32(12, 10, 22))
Entity(model='cube', position=(9, 5, 0), scale=(0.5, 12, 30), color=color.rgb32(12, 10, 22))

# МАССИВНЫЙ ТАКТИЧЕСКИЙ СТОЛ ПЕРЕД ИГРОКОМ
table_top = Entity(model='cube', position=(0, 1.5, 0), scale=(6.8, 0.25, 3.8), color=color.rgb32(36, 22, 18), texture='white_cube')
table_rim = Entity(model='cube', position=(0, 1.52, 0), scale=(6.9, 0.12, 3.9), color=color.rgb32(88, 28, 135))
for lx in (-3.0, 3.0):
    for lz in (-1.5, 1.5):
        Entity(model='cube', position=(lx, 0.75, lz), scale=(0.25, 1.5, 0.25), color=color.rgb32(20, 14, 14))

# Настольная лампа-сфера сверху над столом
lamp_shade = Entity(model='cone', position=(0, 5.2, 0.2), rotation_x=180, scale=(1.4, 0.8, 1.4), color=color.rgb32(251, 191, 36))
lamp_bulb  = Entity(model='sphere', position=(0, 4.8, 0.2), scale=0.45, color=color.rgb32(254, 240, 138))

# ПРОТИВНИК НАПРОТИВ ЗА СТОЛОМ: ДВУХЪЯДЕРНЫЙ БИПОЛЯР
enemy_anchor = Entity(position=(0, 3.1, 2.6))
enemy_body   = Entity(parent=enemy_anchor, model='cube', y=-0.9, scale=(1.8, 1.5, 0.9), color=color.rgb32(24, 16, 36))
enemy_mask   = Entity(parent=enemy_anchor, model='icosphere', y=0.35, scale=(1.1, 1.35, 0.95), color=color.rgb32(226, 232, 240))
eye_left     = Entity(parent=enemy_mask, model='sphere', position=(-0.25, 0.15, -0.45), scale=0.18, color=color.rgb32(239, 68, 68))
eye_right    = Entity(parent=enemy_mask, model='sphere', position=(0.25, 0.15, -0.45), scale=0.18, color=color.rgb32(168, 85, 247))

# Два вращающихся ядра над плечами противника (Эйфория и Бездна)
core_left  = Entity(parent=enemy_anchor, model='diamond', position=(-1.4, 0.5, 0), scale=(0.45, 0.75, 0.45), color=color.rgb32(232, 121, 249))
core_right = Entity(parent=enemy_anchor, model='diamond', position=(1.4, 0.5, 0), scale=(0.45, 0.75, 0.45), color=color.rgb32(239, 68, 68))

# === ИНТЕРАКТИВНЫЕ 3D-АРТЕФАКТЫ НА СТОЛЕ ПЕРЕД ТОБОЙ ===
# 1. Кристалл Рентгена (Слева на столе)
art_crystal = Entity(model='diamond', position=(-2.1, 2.0, -0.5), scale=(0.55, 0.9, 0.55), color=color.rgb32(56, 189, 248), collider='box')
# 2. Золотой Куб Логики (Ближе к центру слева)
art_cube    = Entity(model='cube', position=(-0.9, 1.85, -0.8), scale=(0.48, 0.48, 0.48), color=color.rgb32(251, 191, 36), collider='box')
# 3. Осколок Зазеркалья (Справа на столе)
art_mirror  = Entity(model='icosphere', position=(2.1, 1.95, -0.5), scale=(0.55, 0.55, 0.55), color=color.rgb32(232, 121, 249), collider='box')
# 4. Свиток/Планшет Текущей Ситуации (В центре стола)
art_scroll  = Entity(model='cube', position=(0, 1.66, -0.3), scale=(1.5, 0.08, 1.0), color=color.rgb32(241, 245, 249), collider='box')

# === HUD-ИНТЕРФЕЙС ДУЭЛИ ЗА СТОЛОМ ===
title_txt = Text(text='3D-СТОЛ ДУЭЛИ // КЛИКАЙ ПО АРТЕФАКТАМ НА СТОЛЕ ИЛИ ЖМИ [1], [2], [3] ДЛЯ ОТВЕТА | [ESC] ВЫХОД', position=(-0.86, 0.47), scale=0.82, color=color.rgb32(192, 132, 252))
boss_hp_txt = Text(text='ЗАЩИТА МАСКИ (БИПОЛЯР): 100%  |  ТВОЙ S-IQ БОНУС: +0', position=(-0.86, 0.43), scale=0.9, color=color.rgb32(248, 113, 113))

story_panel = Panel(scale=(1.45, 0.24), position=(0, -0.32), color=color.rgba32(12, 10, 22, 225))
story_txt   = Text(
    text='БИПОЛЯР: «Ты единственный, кто меня понимает! Давай рискнём всем прямо сейчас, не проверяя цифры!»\n\n[1] ЩИТ «ТУМАН» (Охладить пыл)    |    [2] ВОПРОС «КАК?» (Потребовать расчёт)    |    [3] СПОР В ЛОБ (Ошибка)',
    position=(0, -0.31), origin=(0, 0), scale=0.92, color=color.rgb32(248, 250, 252), wordwrap=68
)
hint_txt = Text(text='Подсказка: нажми мышкой на синий Кристалл Рентгена слева на столе, чтобы просканировать маску!', position=(-0.86, -0.46), scale=0.85, color=color.rgb32(56, 189, 248))

rounds = [
    {
        "q": "БИПОЛЯР [ЯДРО 1: ЭЙФОРИЯ]: «Мы гении! Вложи 50% ресурса сейчас, а завтра получишь +50% от остатка — выйдешь в плюс!»\n\n[1] ЩИТ «ТУМАН»   |   [2] ВОПРОС «КАК?» (Вскрыть потерю -25%)   |   [3] СОГЛАСИТЬСЯ НА СДЕЛКУ",
        "best": "2",
        "clue": "РЕНТГЕН КРИСТАЛЛА: Ловушка симметричных процентов! От 100 останется 75 (-25% убытка). Жми [2]!"
    },
    {
        "q": "БИПОЛЯР [ЯДРО 2: БЕЗДНА]: «Я так и знал, что ты бездушный эгоист! Из-за тебя всё рухнуло, ты обязан всё исправить!»\n\n[1] ЩИТ «ТУМАН» + ЯРЛЫК   |   [2] НАЧАТЬ ОПРАВДЫВАТЬСЯ   |   [3] НАКРИЧАТЬ В ОТВЕТ",
        "best": "1",
        "clue": "РЕНТГЕН КРИСТАЛЛА: Давление на чувство вины! Не оправдывайся и не злись — жми [1] (Щит «Туман»)!"
    },
    {
        "q": "МЕТА-КАРДИНАЛ [ДВОЙНАЯ СВЯЗКА]: «Если промолчишь — ты согласен, что неправ. А если споришь — у тебя сдают нервы!»\n\n[1] ОПРАВДАТЬСЯ   |   [2] ПРОМОЛЧАТЬ   |   [3] ИНВЕРСНЫЙ САБОТАЖ (Вскрыть ловушку вопроса)",
        "best": "3",
        "clue": "РЕНТГЕН КРИСТАЛЛА: Это ловушка Дамбл-байнд. Выйди за рамки выбора — жми [3]!"
    }
]

r_idx = 0
boss_hp = 100
siq_earned = 0
t_acc = 0

def update_round_ui():
    cur = rounds[r_idx % len(rounds)]
    story_txt.text = cur["q"]
    boss_hp_txt.text = f'ЗАЩИТА МАСКИ: {boss_hp}%  |  ЗАРАБОТАНО В 3D: +{siq_earned} S-IQ'

# Клики мышкой по 3D-артефактам на столе
art_crystal.on_click = lambda: setattr(hint_txt, 'text', rounds[r_idx % len(rounds)]["clue"])
art_cube.on_click    = lambda: setattr(hint_txt, 'text', 'ЗОЛОТОЙ КУБ: Отделяй проверяемые факты от эмоциональных манипуляций!')
art_mirror.on_click  = lambda: setattr(hint_txt, 'text', 'ОСКОЛОК ЗАЗЕРКАЛЬЯ: Взгляни на ситуацию со стороны — кому выгодна спешка?')
art_scroll.on_click  = lambda: setattr(hint_txt, 'text', 'СВИТОК ЗАДАЧИ: Используй клавиши [1], [2] или [3], чтобы нанести тактический удар!')

def input(key):
    global r_idx, boss_hp, siq_earned
    if key in ('1', '2', '3'):
        cur = rounds[r_idx % len(rounds)]
        if key == cur["best"]:
            boss_hp = max(0, boss_hp - 35)
            siq_earned += 250
            hint_txt.text = 'ТОЧНЫЙ УДАР! Защита маски пробита! (+250 S-IQ)'
            hint_txt.color = color.rgb32(16, 185, 129)
            enemy_mask.blink(color.rgb32(239, 68, 68), duration=0.3)
            if boss_hp <= 0:
                boss_hp = 100
                hint_txt.text = 'БОСС ПОВЕРЖЕН ЗА СТОЛОМ! Новая маска занимает место напротив...'
            r_idx += 1
            update_round_ui()
        else:
            hint_txt.text = 'ПРОМАХ! Ты попал в ловушку маски — кликни по синему Кристаллу слева для подсказки!'
            hint_txt.color = color.rgb32(248, 113, 113)
    if key == 'escape':
        application.quit()

def update():
    global t_acc
    t_acc += time.dt

    # Плавное парение и вращение артефактов на столе
    art_crystal.rotation_y += time.dt * 65
    art_crystal.y = 2.0 + math.sin(t_acc * 2.5) * 0.08

    art_cube.rotation_y -= time.dt * 45
    art_cube.rotation_x += time.dt * 30

    art_mirror.rotation_y += time.dt * 50
    art_mirror.y = 1.95 + math.cos(t_acc * 2.2) * 0.07

    # Дыхание и покачивание противника напротив за столом
    enemy_anchor.y = 3.1 + math.sin(t_acc * 1.8) * 0.1
    core_left.y  = 0.5 + math.sin(t_acc * 3.0) * 0.25
    core_right.y = 0.5 - math.sin(t_acc * 3.0) * 0.25
    core_left.rotation_y += time.dt * 90
    core_right.rotation_y -= time.dt * 90

update_round_ui()
app.run()
